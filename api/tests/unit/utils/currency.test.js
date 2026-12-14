'use strict';

const {
  policy,
  formatMoney,
  toIntegrationMinor,
  fromIntegrationMinor,
  CURRENCY_AMOUNT_UNIT_TOMAN,
} = require('../../../src/utils/currency');

describe('currency policy — Ghazal Toman', () => {
  const tomanBranch = {
    currency_text: 'Iran Toman / IRR or تومان',
    currency_type: 'تومان',
    currency_amount_unit: CURRENCY_AMOUNT_UNIT_TOMAN,
  };

  test('toman branch uses zero digits and تومان symbol', () => {
    const p = policy(tomanBranch);
    expect(p.currencyAmountUnit).toBe(CURRENCY_AMOUNT_UNIT_TOMAN);
    expect(p.currencyDigits).toBe(0);
    expect(p.currencySymbol).toBe('تومان');
    expect(p.integrationCurrencyCode).toBe('IRR');
    expect(p.factor).toBe(1);
  });

  test('formatMoney uses fa-IR grouping without fraction digits', () => {
    const out = formatMoney(15000, tomanBranch, { locale: 'fa-IR' });
    expect(out).toMatch(/تومان$/);
    expect(out).not.toMatch(/[,.]\d{2}\s/);
    expect(out).toMatch(/۱۵/);
  });

  test('formatMoney omitSuffix', () => {
    const out = formatMoney(250000, tomanBranch, { locale: 'fa-IR', omitSuffix: true });
    expect(out).not.toContain('تومان');
  });

  test('integration boundary multiplies by ten for Rial minor', () => {
    expect(toIntegrationMinor(1500, tomanBranch)).toBe(15000);
    expect(fromIntegrationMinor(15000, tomanBranch)).toBe(1500);
  });

  test('infers toman from currency label text', () => {
    expect(policy({ currency_text: 'Iran Toman / IRR or تومان' }).currencyAmountUnit).toBe(
      CURRENCY_AMOUNT_UNIT_TOMAN
    );
  });
});
