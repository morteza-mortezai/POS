/* Currency metadata and decimal/minor-unit conversion shared by Captain and POS. */
(function (host) {
  'use strict';

  /** Ghazal internal amount unit — not ISO 4217. */
  const CURRENCY_AMOUNT_UNIT_TOMAN = 'toman';
  /** ISO code used at integration boundaries when the shop stores Toman. */
  const INTEGRATION_CURRENCY_IRR = 'IRR';

  function normalizeAmountUnit(value) {
    const unit = String(value ?? '')
      .trim()
      .toLowerCase();
    return unit === CURRENCY_AMOUNT_UNIT_TOMAN ? CURRENCY_AMOUNT_UNIT_TOMAN : '';
  }

  function inferAmountUnit(value = {}) {
    const explicit = normalizeAmountUnit(
      value.currency_amount_unit ??
        value.currencyAmountUnit ??
        value.amountUnit ??
        value.amount_unit
    );
    if (explicit) return explicit;
    const text = [value.currency_text, value.currency_type, value.currency, value.currencyCode]
      .filter(Boolean)
      .join(' ');
    if (/toman|تومان/i.test(text)) return CURRENCY_AMOUNT_UNIT_TOMAN;
    return '';
  }

  function displayLocale(setting = {}, options = {}) {
    if (options.locale) return options.locale;
    const lang = host.document?.documentElement?.lang;
    if (lang) return lang;
    if (inferAmountUnit(setting) === CURRENCY_AMOUNT_UNIT_TOMAN) return 'fa-IR';
    return undefined;
  }

  const supported = new Set(
    Intl.supportedValuesOf ? [...Intl.supportedValuesOf('currency'), 'CLF', 'UYW'] : []
  );
  function policy(value = {}) {
    if (typeof value === 'string') value = { currency: value };
    const text = [
      value.currencyCode,
      value.currency_code,
      value.currency_text,
      value.currency_type,
      value.currency,
    ]
      .filter(Boolean)
      .join(' ');
    // Historical checkout labels can contain a retired ISO code that Intl no longer lists.
    const declared = value.currencyCode || value.currency_code;
    const catalogCode = String(value.currency || '').match(/\/\s*([A-Z]{3})\b/);
    const code =
      (/^[A-Z]{3}$/.test(declared || '') && declared) ||
      catalogCode?.[1] ||
      (text.match(/\b[A-Z]{3}\b/g) || []).find((part) => !supported.size || supported.has(part)) ||
      '';
    const amountUnit = inferAmountUnit(value);
    const explicit = value.currencyDigits ?? value.currency_digits;
    const digits =
      Number.isInteger(explicit) && explicit >= 0 && explicit <= 4
        ? explicit
        : amountUnit === CURRENCY_AMOUNT_UNIT_TOMAN
          ? 0
          : code
            ? new Intl.NumberFormat('en', { style: 'currency', currency: code }).resolvedOptions()
                .maximumFractionDigits
            : 2;
    let symbol = String(
      value.currencySymbol ??
        value.currency_symbol ??
        value.currency ??
        value.currency_type ??
        (amountUnit === CURRENCY_AMOUNT_UNIT_TOMAN ? 'تومان' : code || '')
    )
      .split('')
      .filter((character) => character.charCodeAt(0) >= 32 && !'<>&"\''.includes(character))
      .join('')
      .slice(0, 32);
    if (amountUnit === CURRENCY_AMOUNT_UNIT_TOMAN && !symbol) symbol = 'تومان';
    return {
      currencyCode: code,
      currencyDigits: digits,
      currencySymbol: symbol,
      currency: symbol,
      currencyAmountUnit: amountUnit,
      integrationCurrencyCode:
        amountUnit === CURRENCY_AMOUNT_UNIT_TOMAN ? INTEGRATION_CURRENCY_IRR : code,
      factor: 10 ** digits,
    };
  }
  // Legacy tills can store just the Indian rupee sign. Use it only for
  // new counter receipts, never to reinterpret an old bill or journal.
  function counterPolicy(branch = {}) {
    const money = policy(branch);
    if (
      !money.currencyCode &&
      money.currencySymbol === '₹' &&
      !branch.currencyCode &&
      !branch.currency_code &&
      (!branch.currency || branch.currency === '₹')
    ) {
      money.currencyCode = 'INR';
    }
    return money;
  }
  // Existing persisted bills used hundredths. Never reinterpret old journals
  // using today's branch settings or a newly inferred currency precision.
  function snapshot(value = {}) {
    return policy({ ...value, currencyDigits: value.currencyDigits ?? value.currency_digits ?? 2 });
  }
  function toMinor(value, setting = {}) {
    const digits = policy(setting).currencyDigits;
    const text = String(value ?? 0).trim();
    const match = /^([+-]?)(\d+)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(text);
    if (!match || text.length > 128) throw new Error('Invalid amount');
    const fraction = match[3] || '',
      exponent = Number(match[4] || 0);
    if (Math.abs(exponent) > 100) throw new Error('Invalid amount');
    let amount = BigInt(match[2] + fraction);
    const scale = digits + exponent - fraction.length;
    if (scale >= 0) amount *= 10n ** BigInt(scale);
    else {
      const divisor = 10n ** BigInt(-scale);
      amount = (amount + divisor / 2n) / divisor;
    }
    const result = Number(amount) * (match[1] === '-' ? -1 : 1);
    if (!Number.isSafeInteger(result)) throw new Error('Invalid amount');
    return result;
  }
  function fromMinor(value, setting = {}) {
    if (!Number.isSafeInteger(value)) throw new Error('Invalid amount');
    return value / policy(setting).factor;
  }

  /** Half-up rounding to branch currency precision (major units). */
  function roundMoney(value, setting = {}) {
    const p = policy(setting);
    return fromMinor(toMinor(value, p), p);
  }

  /** Digits on a stored bill/row, else active branch policy. */
  function recordCurrencyDigits(record = {}, fallbackSetting = {}) {
    const d = record.currencyDigits ?? record.currency_digits;
    if (Number.isInteger(d) && d >= 0 && d <= 4) return d;
    return policy(fallbackSetting).currencyDigits;
  }

  /** HTML `step` for currency number inputs (not quantities or percentages). */
  function moneyInputStep(setting = {}) {
    const digits = policy(setting).currencyDigits;
    if (!digits) return '1';
    const step = 1 / 10 ** digits;
    const text = step.toFixed(digits);
    return text.replace(/\.?0+$/, '') || '1';
  }

  /** Sale integrity slack for a currency scale (whole units, paisa, fils, …). */
  function toleranceForDigits(digits) {
    const d = Number.isInteger(digits) && digits >= 0 ? digits : 2;
    if (d === 2) return 0.011; // legacy INR/paisa float slack in money-invariants
    return 0.5 / 10 ** d + 1e-9;
  }

  /** Convert stored Toman major/minor amounts to Rial minor for IRR-only integrations. */
  function toIntegrationMinor(value, setting = {}) {
    const p = policy(setting);
    const minor = Number.isInteger(value) ? value : toMinor(value, p);
    if (p.currencyAmountUnit === CURRENCY_AMOUNT_UNIT_TOMAN) return minor * 10;
    return minor;
  }
  function fromIntegrationMinor(value, setting = {}) {
    if (!Number.isInteger(value)) throw new Error('Invalid amount');
    const p = policy(setting);
    if (p.currencyAmountUnit === CURRENCY_AMOUNT_UNIT_TOMAN) {
      if (value % 10 !== 0) throw new Error('Invalid amount');
      return value / 10;
    }
    return value;
  }

  function formatMoney(value, setting = {}, options = {}) {
    const p = policy(setting);
    const amount = Number(value);
    const safe = Number.isFinite(amount) ? roundMoney(amount, p) : 0;
    const locale = displayLocale(setting, options);
    const omitSuffix = options.omitSuffix === true || options.suffix === false;
    const digits = Number.isInteger(options.fractionDigits)
      ? options.fractionDigits
      : p.currencyDigits;
    const formatted = new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      signDisplay: options.signDisplay || 'auto',
    }).format(safe);
    if (omitSuffix) return formatted;
    const suffix = options.suffix != null ? String(options.suffix) : p.currencySymbol || '';
    const unit = suffix.trim();
    return unit ? formatted + '\u00a0' + unit : formatted;
  }

  function format(value, setting = {}, locale) {
    const p = policy(setting);
    if (p.currencyAmountUnit === CURRENCY_AMOUNT_UNIT_TOMAN) {
      return formatMoney(value, setting, { locale: locale ?? displayLocale(setting) });
    }
    const amount = Number.isFinite(Number(value)) ? roundMoney(value, p) : 0;
    const options = {
      minimumFractionDigits: p.currencyDigits,
      maximumFractionDigits: p.currencyDigits,
    };
    if (p.currencyCode)
      return new Intl.NumberFormat(locale, {
        ...options,
        style: 'currency',
        currency: p.currencyCode,
      }).format(amount);
    return p.currencySymbol + new Intl.NumberFormat(locale, options).format(amount);
  }
  const api = {
    CURRENCY_AMOUNT_UNIT_TOMAN,
    INTEGRATION_CURRENCY_IRR,
    policy,
    counterPolicy,
    snapshot,
    toMinor,
    fromMinor,
    roundMoney,
    recordCurrencyDigits,
    moneyInputStep,
    toleranceForDigits,
    toIntegrationMinor,
    fromIntegrationMinor,
    formatMoney,
    format,
    displayLocale,
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (host && host.localStorage) {
    const ghazalMoneyDefault = () =>
      JSON.stringify({
        currency: 'تومان',
        currency_text: 'Iran Toman / IRR or تومان',
        currencyCode: INTEGRATION_CURRENCY_IRR,
        currencyDigits: 0,
        currencyAmountUnit: CURRENCY_AMOUNT_UNIT_TOMAN,
      });
    const fallbackMoneyJson = () => {
      const lang = host.document?.documentElement?.lang || '';
      if (lang === 'fa' || lang.startsWith('fa-')) return ghazalMoneyDefault();
      return '{"currency":"₹","currencyCode":"INR"}';
    };
    api.current = () => {
      try {
        return policy(
          JSON.parse(
            host.localStorage.getItem(
              'posnic.money.' + (host.localStorage.getItem('branch_id') || '')
            ) || fallbackMoneyJson()
          )
        );
      } catch {
        return policy();
      }
    };
    api.remember = (value, branchId) =>
      host.localStorage.setItem(
        'posnic.money.' + (branchId || host.localStorage.getItem('branch_id') || ''),
        JSON.stringify(policy(value))
      );
    api.display = (value) =>
      format(value, api.current(), host.document?.documentElement.lang || undefined);
    api.html = (value) =>
      api
        .display(value)
        .replace(
          /[&<>"']/g,
          (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
        );
    host.CaptainMoney = api;
    if (host.attachPosnicMoney && host.PosnicPro) {
      host.attachPosnicMoney(host.PosnicPro, api);
    }
    if (
      host.jQuery &&
      typeof host.jQuery.number === 'function' &&
      !host.jQuery.number.__posnicMoney
    ) {
      const numericFormat = host.jQuery.number;
      host.jQuery.number = function (value, decimals) {
        const digits = api.current().currencyDigits;
        if (arguments.length < 2 || decimals === 2) {
          return numericFormat.call(
            this,
            value,
            arguments.length < 2 ? digits : decimals === 2 ? digits : decimals,
            arguments[2],
            arguments[3]
          );
        }
        return numericFormat.apply(this, arguments);
      };
      host.jQuery.number.__posnicMoney = true;
    }
    if (host.jQuery && host.jQuery.fn && typeof host.jQuery.fn.number === 'function') {
      const pluginNumber = host.jQuery.fn.number;
      host.jQuery.fn.number = function (value, decimals) {
        const digits = api.current().currencyDigits;
        if (arguments.length >= 2 && decimals === 2) {
          return pluginNumber.call(this, value, digits, arguments[2], arguments[3]);
        }
        return pluginNumber.apply(this, arguments);
      };
    }
  }
})(globalThis.window || globalThis);