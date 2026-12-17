'use strict';

function attachPosnicMoney(PosnicPro, options = {}) {
  const defaultDigits = Number.isInteger(options.digits) ? options.digits : 2;
  const sign = options.sign != null ? options.sign : '₹';
  PosnicPro.moneyDigits = () => defaultDigits;
  PosnicPro.formatMoneyAmount = (amount, opts) => {
    const d =
      opts && Number.isInteger(opts.fractionDigits) ? opts.fractionDigits : defaultDigits;
    const n = Number(amount) || 0;
    if (d === 0) return String(Math.round(n));
    return n.toFixed(d);
  };
  PosnicPro.formatMoney = (amount, opts = {}) => {
    const omit = opts.omitSuffix === true || opts.suffix === false;
    const d = Number.isInteger(opts.fractionDigits) ? opts.fractionDigits : defaultDigits;
    const amt = PosnicPro.formatMoneyAmount(amount, { fractionDigits: d });
    if (omit) return amt;
    const unit = opts.suffix != null ? String(opts.suffix) : sign;
    return unit ? unit + '\u00a0' + amt : amt;
  };
  PosnicPro.parseMoneyText = (text) => {
    const m = String(text == null ? '' : text)
      .replace(/,/g, '')
      .match(/-?\d+(?:\.\d+)?/);
    const n = m ? parseFloat(m[0]) : 0;
    return Number.isFinite(n) ? n : 0;
  };
}

function sliceSalesHelper(win, source, name) {
  const start = source.indexOf('    ' + name + ': function');
  if (start < 0) return;
  const end = source.indexOf('\n    },', start);
  win.eval(
    'PosnicPro.sales.' +
      name +
      ' = ' +
      source.slice(source.indexOf('function', start), end + 6) +
      ';'
  );
}

function attachSalesMoneyHelpers(win, source, options) {
  attachPosnicMoney(win.PosnicPro, options);
  [
    'displayMoney',
    'moneyDigits',
    'moneyRound',
    'moneyText',
    'moneyInput',
    'lineUnitPrice',
    'lineTotalAmount',
    'setLinePriceDisplay',
    'setLineTotalDisplay',
    'setMoneyCell',
  ].forEach((name) => sliceSalesHelper(win, source, name));
}

module.exports = { attachPosnicMoney, attachSalesMoneyHelpers, sliceSalesHelper };