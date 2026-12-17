'use strict';

const {
  normalizeDigits,
  parseJalaliDate,
  getGregorianApiDate,
  formatJalaliDate,
  isLeapJalaaliYear,
  isValidJalaaliDate,
  jalaaliToGregorian,
} = require('../../../src/utils/jalali');

describe('jalali conversion', () => {
  test('Gregorian Nowruz 2026-03-21 maps to 1405/01/01', () => {
    const d = new Date(Date.UTC(2026, 2, 21, 12, 0, 0));
    expect(formatJalaliDate(d, { persianDigits: false, timeZone: 'Asia/Tehran' })).toBe(
      '1405/01/01'
    );
  });

  test('Jalali 1404/01/01 maps to 2025-03-21', () => {
    expect(getGregorianApiDate('1404/01/01')).toBe('2025-03-21');
  });

  test('leap Esfand 1403 has 30 days', () => {
    expect(isLeapJalaaliYear(1403)).toBe(true);
    expect(isValidJalaaliDate(1403, 12, 30)).toBe(true);
    expect(isValidJalaaliDate(1403, 12, 31)).toBe(false);
  });

  test('non-leap Esfand 1402 has 29 days', () => {
    expect(isLeapJalaaliYear(1402)).toBe(false);
    expect(isValidJalaaliDate(1402, 12, 29)).toBe(true);
    expect(isValidJalaaliDate(1402, 12, 30)).toBe(false);
  });

  test('invalid Jalali dates are rejected', () => {
    expect(parseJalaliDate('1404/13/01')).toBeNull();
    expect(parseJalaliDate('1404/00/10')).toBeNull();
    expect(parseJalaliDate('not-a-date')).toBeNull();
  });

  test('round-trip through conversion helpers', () => {
    const g = jalaaliToGregorian(1404, 12, 29);
    expect(g).toEqual({ gy: 2026, gm: 3, gd: 20 });
  });
});

describe('jalali input parsing', () => {
  test('normalizes Persian and Arabic digits', () => {
    expect(normalizeDigits('۱۴۰۵/۰۹/۲۶')).toBe('1405/09/26');
    expect(normalizeDigits('١٤٠٥/٠٩/٢٦')).toBe('1405/09/26');
  });

  test('parses slash-separated Latin digits', () => {
    const p = parseJalaliDate('1405/09/26');
    expect(p).toEqual({ jy: 1405, jm: 9, jd: 26 });
  });
});
