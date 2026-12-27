'use strict';

/**
 * Central Jalali (Shamsi) calendar helpers for Ghazal.
 * Storage and APIs stay Gregorian; this module is presentation and input only.
 *
 * Browser: loaded after vendor/jalaali-js.js; attaches PosnicPro.dates.
 * Node: require('jalaali-js') directly.
 */

const PERSIAN_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

const PERSIAN_MONTHS_SHORT = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

const PERSIAN_WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];

const PERSIAN_WEEKDAYS_SHORT = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'];

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_INDIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function loadJalaaliLib() {
  if (typeof require === 'function') {
    try {
      return require('jalaali-js');
    } catch (e) {
      /* fall through */
    }
  }
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  if (g.__jalaaliJs) return g.__jalaaliJs;
  throw new Error('jalaali-js is not loaded');
}

function normalizeDigits(value) {
  if (value == null) return '';
  let s = String(value);
  s = s.replace(/[۰-۹]/g, (ch) => String(PERSIAN_DIGITS.indexOf(ch)));
  s = s.replace(/[٠-٩]/g, (ch) => String(ARABIC_INDIC_DIGITS.indexOf(ch)));
  return s;
}

function toLatinDigits(value, usePersian) {
  const str = String(value == null ? '' : value);
  if (!usePersian) return str;
  return str.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

function pad2(n) {
  return n < 10 ? `0${n}` : String(n);
}

function isValidInstant(d) {
  return d instanceof Date && !Number.isNaN(d.getTime());
}

function calendarEnabledForLanguage(code) {
  const primary = String(code || '')
    .trim()
    .toLowerCase()
    .split('-')[0];
  return primary === 'fa';
}

function buildApi(factory) {
  const jalaali = loadJalaaliLib();

  function partsFromGregorian(date, timeZone) {
    if (!isValidInstant(date)) return null;
    let gy;
    let gm;
    let gd;
    if (timeZone && typeof factory.momentTz === 'function') {
      const m = factory.momentTz(date, timeZone);
      gy = m.year();
      gm = m.month() + 1;
      gd = m.date();
    } else {
      gy = date.getFullYear();
      gm = date.getMonth() + 1;
      gd = date.getDate();
    }
    const j = jalaali.toJalaali(gy, gm, gd);
    return { jy: j.jy, jm: j.jm, jd: j.jd, gy, gm, gd };
  }

  function gregorianDateFromJalali(jy, jm, jd, timeZone) {
    if (!jalaali.isValidJalaaliDate(jy, jm, jd)) return null;
    const g = jalaali.toGregorian(jy, jm, jd);
    if (timeZone && typeof factory.momentTz === 'function') {
      return factory
        .momentTz(`${g.gy}-${pad2(g.gm)}-${pad2(g.gd)}`, 'YYYY-MM-DD', timeZone)
        .startOf('day')
        .toDate();
    }
    return new Date(g.gy, g.gm - 1, g.gd);
  }

  function parseJalaliParts(value) {
    const raw = normalizeDigits(value).trim();
    if (!raw) return null;
    const m = raw.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})/);
    if (!m) return null;
    const jy = parseInt(m[1], 10);
    const jm = parseInt(m[2], 10);
    const jd = parseInt(m[3], 10);
    if (!jalaali.isValidJalaaliDate(jy, jm, jd)) return null;
    return { jy, jm, jd };
  }

  function formatJalaliDate(date, options = {}) {
    const parts = partsFromGregorian(date, options.timeZone);
    if (!parts) return '';
    const sep = options.separator || '/';
    const persianDigits = options.persianDigits !== false;
    const text = `${parts.jy}${sep}${pad2(parts.jm)}${sep}${pad2(parts.jd)}`;
    return toLatinDigits(text, persianDigits);
  }

  function formatJalaliDateTime(date, options = {}) {
    if (!isValidInstant(date)) return '';
    const tz = options.timeZone;
    let timeStr;
    if (typeof factory.momentTz === 'function') {
      const m = tz ? factory.momentTz(date, tz) : factory.momentTz(date);
      timeStr = ` ${m.format('HH:mm')}`;
    } else {
      timeStr = ` ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
    }
    return (
      formatJalaliDate(date, options) + toLatinDigits(timeStr, options.persianDigits !== false)
    );
  }

  function weekdayIndexFromInstant(date, timeZone) {
    if (!isValidInstant(date)) return -1;
    if (timeZone && typeof factory.momentTz === 'function') {
      return factory.momentTz(date, timeZone).day();
    }
    return date.getDay();
  }

  function formatJalaliLongDate(date, options = {}) {
    const parts = partsFromGregorian(date, options.timeZone);
    if (!parts) return '';
    const wd = weekdayIndexFromInstant(
      date instanceof Date ? date : new Date(date),
      options.timeZone
    );
    const monthName = getJalaliMonthName(parts.jm, false);
    const persianDigits = options.persianDigits !== false;
    const weekday = wd >= 0 ? getJalaliWeekdayName(wd) : '';
    const text = weekday
      ? `${weekday}، ${parts.jd} ${monthName} ${parts.jy}`
      : `${parts.jd} ${monthName} ${parts.jy}`;
    return toLatinDigits(text, persianDigits);
  }

  function getJalaliMonthName(month, short) {
    const idx = month - 1;
    if (idx < 0 || idx > 11) return '';
    return short ? PERSIAN_MONTHS_SHORT[idx] : PERSIAN_MONTHS[idx];
  }

  function getJalaliWeekdayName(dayIndex, short) {
    if (dayIndex < 0 || dayIndex > 6) return '';
    return short ? PERSIAN_WEEKDAYS_SHORT[dayIndex] : PERSIAN_WEEKDAYS[dayIndex];
  }

  function getGregorianApiDate(jalaliValue, timeZone) {
    const parts =
      typeof jalaliValue === 'object' && jalaliValue ? jalaliValue : parseJalaliParts(jalaliValue);
    if (!parts) return '';
    const g = jalaali.toGregorian(parts.jy, parts.jm, parts.jd);
    return `${g.gy}-${pad2(g.gm)}-${pad2(g.gd)}`;
  }

  function gregorianApiDateTimeFromDisplay(display, timeZone) {
    const raw = String(display || '').trim();
    if (!raw) return '';
    const normalized = normalizeDigits(raw);
    const jalaliMatch = normalized.match(
      /^(\d{4})[./-](\d{1,2})[./-](\d{1,2})(?:\s+(\d{1,2}):(\d{2})(?:\s*([ap]m))?)?/i
    );
    const yearHint = jalaliMatch ? Number(jalaliMatch[1]) : 0;
    if (jalaliMatch && yearHint >= 1200 && yearHint < 1700) {
      const parts = parseJalaliParts(`${jalaliMatch[1]}/${jalaliMatch[2]}/${jalaliMatch[3]}`);
      if (!parts) return '';
      const g = jalaali.toGregorian(parts.jy, parts.jm, parts.jd);
      let hours = jalaliMatch[4] != null ? parseInt(jalaliMatch[4], 10) : 0;
      const minutes = jalaliMatch[5] != null ? parseInt(jalaliMatch[5], 10) : 0;
      const ampm = jalaliMatch[6];
      if (ampm) {
        const lower = ampm.toLowerCase();
        if (lower === 'pm' && hours < 12) hours += 12;
        if (lower === 'am' && hours === 12) hours = 0;
      }
      if (typeof factory.momentTz === 'function') {
        const tz = timeZone || factory.defaultTimeZone();
        return factory
          .momentTz({ year: g.gy, month: g.gm - 1, day: g.gd, hour: hours, minute: minutes }, tz)
          .format('YYYY/MM/DD hh:mm A');
      }
      return `${g.gy}/${pad2(g.gm)}/${pad2(g.gd)} ${pad2(hours % 12 || 12)}:${pad2(minutes)} ${hours >= 12 ? 'PM' : 'AM'}`;
    }
    return raw;
  }

  function jalaliMonthLength(jy, jm) {
    return jalaali.jalaaliMonthLength(jy, jm);
  }

  function isLeapJalaaliYear(jy) {
    return jalaali.isLeapJalaaliYear(jy);
  }

  function getJalaliToday(timeZone) {
    return partsFromGregorian(new Date(), timeZone);
  }

  return {
    PERSIAN_MONTHS,
    PERSIAN_WEEKDAYS,
    normalizeDigits,
    toLatinDigits,
    calendarEnabledForLanguage,
    partsFromGregorian,
    gregorianDateFromJalali,
    parseJalaliDate: parseJalaliParts,
    parseJalaliParts,
    formatJalaliDate,
    formatJalaliDateTime,
    formatJalaliLongDate,
    getJalaliMonthName,
    getJalaliWeekdayName,
    getGregorianApiDate,
    gregorianApiDateTimeFromDisplay,
    jalaliMonthLength,
    isLeapJalaaliYear,
    getJalaliToday,
    jalaaliToGregorian: (jy, jm, jd) => jalaali.toGregorian(jy, jm, jd),
    gregorianToJalali: (date, timeZone) => partsFromGregorian(date, timeZone),
    isValidJalaaliDate: jalaali.isValidJalaaliDate,
  };
}

function browserFactory() {
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  return {
    momentTz(value, arg2, arg3) {
      const m = g.moment || null;
      if (!m) throw new Error('moment is required');
      if (arg3) return m.tz(value, arg2, arg3);
      if (arg2) return m.tz(value, arg2);
      return m(value).tz(this.defaultTimeZone());
    },
    defaultTimeZone() {
      try {
        if (g.PosnicPro && typeof g.PosnicPro.timeZone === 'function') {
          return g.PosnicPro.timeZone();
        }
      } catch (e) {
        /* ignore */
      }
      try {
        return g.moment.tz.guess();
      } catch (e2) {
        return 'Asia/Tehran';
      }
    },
  };
}

function nodeFactory() {
  let moment;
  try {
    moment = require('moment-timezone');
  } catch (e) {
    moment = null;
  }
  return {
    momentTz(value, arg2, arg3) {
      if (!moment) throw new Error('moment-timezone is required');
      if (arg3) return moment.tz(value, arg2, arg3);
      if (arg2) return moment.tz(value, arg2);
      return moment(value).tz('Asia/Tehran');
    },
    defaultTimeZone() {
      return 'Asia/Tehran';
    },
  };
}

function isNodeRuntime() {
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  return Boolean(
    typeof process !== 'undefined' &&
    process.versions &&
    process.versions.node &&
    typeof g.document === 'undefined'
  );
}

const api = buildApi(isNodeRuntime() ? nodeFactory() : browserFactory());

if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}

(function (host) {
  if (!host) return;
  const root = host.PosnicPro || (host.PosnicPro = {});
  root.dates = Object.assign(root.dates || {}, api, {
    useJalali() {
      try {
        if (root.local) {
          const branchCal = root.local.get('calendar_system');
          if (branchCal === 'gregorian') return false;
          if (branchCal === 'jalali') return true;
        }
      } catch (e) {
        /* ignore */
      }
      if (root.i18n && typeof root.i18n.code === 'function') {
        if (api.calendarEnabledForLanguage(root.i18n.code())) return true;
      }
      try {
        if (root.local) {
          const stored = root.local.get('language_code') || '';
          if (api.calendarEnabledForLanguage(stored)) return true;
        }
      } catch (e2) {
        /* ignore */
      }
      return false;
    },
    setFieldFromInstant($el, date) {
      if (!$el || !$el.length || !date) return;
      const instant = date instanceof Date ? date : new Date(date);
      if (!isValidInstant(instant)) return;
      if (!root.dates.useJalali()) return;
      const tz = root.timeZone ? root.timeZone() : undefined;
      const display = api.formatJalaliDateTime(instant, { timeZone: tz, persianDigits: true });
      let apiStr = display;
      if (host.moment) {
        apiStr = host
          .moment(instant)
          .tz(tz || 'Asia/Tehran')
          .format('YYYY/MM/DD hh:mm A');
      }
      $el.val(display);
      $el.data('apiDateTime', apiStr);
      $el.data('gregorianDate', instant);
    },
    refreshUi() {
      if (!root.dates.useJalali()) return;
      if (typeof root.commonDate === 'function') {
        root.commonDate();
      }
      if (root.dashboard && typeof root.dashboard.datePicker === 'function') {
        try {
          root.dashboard.datePicker();
        } catch (e) {
          /* ignore */
        }
      }
      if (root.dates.enhanceDateInputs) root.dates.enhanceDateInputs(host.document);
      if (root.dates.paintDashboardPickers) root.dates.paintDashboardPickers();
    },
    fieldApiValue($el) {
      if (!$el || !$el.length) return '';
      const stored = $el.data('apiDateTime');
      if (stored) return String(stored);
      const raw = $el.val();
      if (!root.dates.useJalali()) return raw;
      return api.gregorianApiDateTimeFromDisplay(raw, root.timeZone ? root.timeZone() : undefined);
    },
    isValidCommonDateField($el) {
      if (!$el || !$el.length) return false;
      const apiStr = String(root.dates.fieldApiValue($el) || '').trim();
      if (!apiStr) return false;
      const m = host.moment;
      if (!m) return true;
      return m(
        apiStr,
        ['YYYY/MM/DD hh:mm A', 'YYYY/MM/DD LT', 'YYYY-MM-DD', m.ISO_8601],
        true
      ).isValid();
    },
    formatMomentRange(start, end, options) {
      const opts = Object.assign(
        { persianDigits: true, timeZone: root.timeZone ? root.timeZone() : undefined },
        options
      );
      const s = start && start.toDate ? start.toDate() : start;
      const e = end && end.toDate ? end.toDate() : end;
      if (!root.dates.useJalali()) {
        const m = host.moment || root.moment;
        if (m && start && start.format) {
          return `${start.format('YYYY/MM/DD h:mm A')} - ${end.format('YYYY/MM/DD h:mm A')}`;
        }
      }
      return `${api.formatJalaliDateTime(s, opts)} - ${api.formatJalaliDateTime(e, opts)}`;
    },
    parseRangeInput(value) {
      const raw = String(value || '').trim();
      if (!raw) return null;
      const idx = raw.indexOf(' - ');
      if (idx === -1) return null;
      const left = raw.slice(0, idx).trim();
      const right = raw.slice(idx + 3).trim();
      if (!root.dates.useJalali()) return { start: left, end: right };
      const maybeGreg = (part) => {
        const y = parseInt(normalizeDigits(part).slice(0, 4), 10);
        return !Number.isNaN(y) && y >= 1700;
      };
      if (maybeGreg(left) || maybeGreg(right)) {
        return { start: left, end: right };
      }
      return {
        start: api.gregorianApiDateTimeFromDisplay(
          left,
          root.timeZone ? root.timeZone() : undefined
        ),
        end: api.gregorianApiDateTimeFromDisplay(
          right,
          root.timeZone ? root.timeZone() : undefined
        ),
      };
    },
    enhanceDateInputs(container) {
      if (!root.dates.useJalali() || !host.jQuery) return;
      const $ = host.jQuery;
      const scope = container ? $(container) : $(host.document);
      scope.find('input[type="date"]').each(function () {
        const $input = $(this);
        if ($input.data('jalaliEnhanced')) return;
        $input.data('jalaliEnhanced', true);
        const text = $('<input type="text" class="form-control jalali-date-proxy">').attr({
          placeholder: '۱۴۰۴/۰۱/۰۱',
          autocomplete: 'off',
        });
        $input.after(text).hide();
        if ($input.val()) {
          const g = new Date($input.val() + 'T12:00:00');
          text.val(api.formatJalaliDate(g, { persianDigits: true }));
        }
        text.on('change blur', function () {
          const apiDate = api.getGregorianApiDate(text.val());
          $input.val(apiDate).trigger('change');
        });
        if (root.dates.attachPicker) root.dates.attachPicker(text, { dateOnly: true });
      });
    },
  });
})(typeof globalThis !== 'undefined' ? globalThis : undefined);
