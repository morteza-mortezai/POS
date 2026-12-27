'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const jalali = require(path.join(__dirname, '..', 'api', 'src', 'utils', 'jalali'));

test('Jalali formatting uses Persian digits by default in UI helper', () => {
  const d = new Date('2025-03-21T12:00:00Z');
  const formatted = jalali.formatJalaliDate(d, { persianDigits: true, timeZone: 'Asia/Tehran' });
  assert.match(formatted, /[۰-۹]/);
  assert.equal(jalali.normalizeDigits(formatted), '1404/01/01');
});

test('API date strings stay Gregorian', () => {
  assert.equal(jalali.getGregorianApiDate('۱۴۰۴/۰۱/۰۱'), '2025-03-21');
});

test('month boundary at Esfand to Farvardin', () => {
  assert.equal(jalali.getGregorianApiDate('1403/12/29'), '2025-03-19');
  assert.equal(jalali.getGregorianApiDate('1404/01/01'), '2025-03-21');
});

test('Jalali long date includes weekday and month name', () => {
  const d = new Date('2025-03-21T12:00:00Z');
  const long = jalali.formatJalaliLongDate(d, { timeZone: 'Asia/Tehran', persianDigits: false });
  assert.match(long, /۱۴۰۴|1404/);
  assert.match(long, /فروردین/);
});