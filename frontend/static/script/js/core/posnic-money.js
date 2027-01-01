/* PosnicPro money display helpers — bridge UI code to CaptainMoney / branch policy. */
(function (host) {
  'use strict';

  function branchDigits(PosnicPro, Money) {
    if (PosnicPro.local) {
      var stored = PosnicPro.local.get('checkout_digits_' + PosnicPro.local.get('branch_id_set'));
      if (/^[0-4]$/.test(String(stored))) return Number(stored);
    }
    if (Money.current) return Money.current().currencyDigits;
    return 2;
  }

  function moneyPolicy(PosnicPro, Money) {
    var digits = branchDigits(PosnicPro, Money);
    var sign = (PosnicPro.local && PosnicPro.local.get('currencySign')) || '';
    if (Money.current) {
      var base = Money.current();
      if (base.currencyDigits === digits) return base;
      return Money.policy({
        currency: base.currencySymbol || sign,
        currencyCode: base.currencyCode,
        currencyDigits: digits,
        currency_amount_unit: base.currencyAmountUnit,
      });
    }
    return Money.policy({ currency: sign, currencyDigits: digits });
  }

  function attach(PosnicPro, Money) {
    if (!PosnicPro || !Money || PosnicPro.formatMoneyAmount) return;

    PosnicPro.moneyPolicy = function () {
      return moneyPolicy(PosnicPro, Money);
    };
    PosnicPro.moneyDigits = function () {
      return moneyPolicy(PosnicPro, Money).currencyDigits;
    };
    PosnicPro.recordCurrencyDigits = function (record, fallback) {
      return Money.recordCurrencyDigits(record, fallback || moneyPolicy(PosnicPro, Money));
    };
    PosnicPro.moneyInputStep = function (setting) {
      return Money.moneyInputStep(setting || moneyPolicy(PosnicPro, Money));
    };
    PosnicPro.roundMoney = function (value, setting) {
      return Money.roundMoney(value, setting || moneyPolicy(PosnicPro, Money));
    };
    PosnicPro.formatMoneyAmount = function (amount, opts) {
      opts = opts || {};
      var setting = moneyPolicy(PosnicPro, Money);
      var fractionDigits = Number.isInteger(opts.fractionDigits)
        ? opts.fractionDigits
        : setting.currencyDigits;
      return Money.formatMoney(amount, setting, {
        omitSuffix: true,
        fractionDigits: fractionDigits,
        locale: opts.locale,
        signDisplay: opts.signDisplay,
      });
    };
    PosnicPro.formatMoney = function (amount, opts) {
      opts = opts || {};
      var setting = moneyPolicy(PosnicPro, Money);
      var omitSuffix = opts.omitSuffix === true || opts.suffix === false;
      var options = {
        locale: opts.locale,
        signDisplay: opts.signDisplay,
        fractionDigits: opts.fractionDigits,
      };
      if (omitSuffix) options.omitSuffix = true;
      else if (opts.suffix != null) options.suffix = opts.suffix;
      return Money.formatMoney(amount, setting, options);
    };
    PosnicPro.parseMoneyText = function (text) {
      var m = String(text == null ? '' : text)
        .replace(/,/g, '')
        .match(/-?\d+(?:\.\d+)?/);
      var n = m ? parseFloat(m[0]) : 0;
      return Number.isFinite(n) ? n : 0;
    };
  }

  host.attachPosnicMoney = attach;
  if (typeof module === 'object' && module.exports) module.exports = { attach, moneyPolicy, branchDigits };
})(globalThis.window || globalThis);