'use strict';

/**
 * Persian Jalali date (and optional time) picker for Ghazal.
 * Keeps Gregorian instants for API via data('apiDateTime') on the input.
 */
(function ($, host) {
  if (!$ || !host.PosnicPro || !host.PosnicPro.dates) return;

  const dates = host.PosnicPro.dates;
  const jalaali = host.__jalaaliJs;

  const POPUP_CLASS = 'jalali-datepicker-popup';

  function tz() {
    return host.PosnicPro.timeZone ? host.PosnicPro.timeZone() : 'Asia/Tehran';
  }

  function momentInTz(date) {
    return host.moment(date).tz(tz());
  }

  function syncInput($input, date, options) {
    const m = momentInTz(date);
  const display = options.dateOnly
      ? dates.formatJalaliDate(date, { timeZone: tz(), persianDigits: true })
      : dates.formatJalaliDateTime(date, { timeZone: tz(), persianDigits: true });
    const apiVal = options.dateOnly
      ? `${m.format('YYYY-MM-DD')}`
      : m.format('YYYY/MM/DD hh:mm A');
    $input.val(display);
    $input.data('apiDateTime', apiVal);
    if (!options.dateOnly) {
      $input.data('gregorianDate', date);
    }
  }

  function renderGrid(state) {
    const { viewJy, viewJm, selected, min, max } = state;
    const firstG = dates.gregorianDateFromJalali(viewJy, viewJm, 1, tz());
    const firstDow = firstG.getDay();
    const startOffset = (firstDow + 1) % 7;
    const monthLen = dates.jalaliMonthLength(viewJy, viewJm);
    const cells = [];
    let day = 1;
    for (let i = 0; i < 42; i++) {
      if (i < startOffset || day > monthLen) {
        cells.push('<span class="jalali-dp-cell jalali-dp-empty"></span>');
      } else {
        const jd = day;
        const gDate = dates.gregorianDateFromJalali(viewJy, viewJm, jd, tz());
        let cls = 'jalali-dp-cell';
        if (selected && selected.jy === viewJy && selected.jm === viewJm && selected.jd === jd) {
          cls += ' jalali-dp-selected';
        }
        const today = dates.getJalaliToday(tz());
        if (today && today.jy === viewJy && today.jm === viewJm && today.jd === jd) {
          cls += ' jalali-dp-today';
        }
        if ((min && gDate < min) || (max && gDate > max)) {
          cls += ' jalali-dp-disabled';
        }
        cells.push(
          `<button type="button" class="${cls}" data-jd="${jd}" ${(min && gDate < min) || (max && gDate > max) ? 'disabled' : ''}>${dates.toLatinDigits(jd, true)}</button>`
        );
        day++;
      }
    }
    return cells.join('');
  }

  function buildPopup($input, options) {
    const $pop = $('<div class="' + POPUP_CLASS + '" role="dialog" aria-modal="true"></div>');
    const header = $('<div class="jalali-dp-nav"></div>');
    const title = $('<div class="jalali-dp-title"></div>');
    const prev = $('<button type="button" class="jalali-dp-prev" aria-label="Previous month">&lsaquo;</button>');
    const next = $('<button type="button" class="jalali-dp-next" aria-label="Next month">&rsaquo;</button>');
    header.append(prev, title, next);
    const weekdays = $('<div class="jalali-dp-weekdays"></div>');
    const order = [6, 0, 1, 2, 3, 4, 5];
    order.forEach((d) => {
      weekdays.append(`<span>${dates.getJalaliWeekdayName(d, true)}</span>`);
    });
    const grid = $('<div class="jalali-dp-grid"></div>');
    const footer = $('<div class="jalali-dp-footer"></div>');
    const todayBtn = $('<button type="button" class="btn btn-link btn-sm">امروز</button>');
    const clearBtn = $('<button type="button" class="btn btn-link btn-sm">پاک کردن</button>');
    const okBtn = $('<button type="button" class="btn btn-primary btn-sm">تأیید</button>');
    footer.append(todayBtn, clearBtn, okBtn);
    let timeRow = null;
    if (!options.dateOnly) {
      timeRow = $('<div class="jalali-dp-time"><label>ساعت <input type="number" min="0" max="23" class="form-control form-control-sm jalali-dp-hour"></label><label>دقیقه <input type="number" min="0" max="59" class="form-control form-control-sm jalali-dp-minute"></label></div>');
    }
    $pop.append(header, weekdays, grid, timeRow, footer);

    const state = {
      viewJy: 1403,
      viewJm: 1,
      selected: null,
      min: options.minDate || null,
      max: options.maxDate || null,
      hours: 12,
      minutes: 0,
    };

    function paint() {
      title.text(`${dates.getJalaliMonthName(state.viewJm)} ${dates.toLatinDigits(state.viewJy, true)}`);
      grid.html(renderGrid(state));
    }

    function pickDay(jd) {
      state.selected = { jy: state.viewJy, jm: state.viewJm, jd };
      if (options.dateOnly) {
        const g = dates.gregorianDateFromJalali(state.viewJy, state.viewJm, jd, tz());
        syncInput($input, g, options);
        $input.trigger('change');
        $pop.remove();
        $(document).off('mousedown.jalaliDp');
      } else {
        paint();
      }
    }

    prev.on('click', function () {
      state.viewJm -= 1;
      if (state.viewJm < 1) {
        state.viewJm = 12;
        state.viewJy -= 1;
      }
      paint();
    });
    next.on('click', function () {
      state.viewJm += 1;
      if (state.viewJm > 12) {
        state.viewJm = 1;
        state.viewJy += 1;
      }
      paint();
    });
    grid.on('click', '.jalali-dp-cell:not(.jalali-dp-disabled):not(.jalali-dp-empty)', function () {
      pickDay(parseInt($(this).data('jd'), 10));
    });
    todayBtn.on('click', function () {
      const t = dates.getJalaliToday(tz());
      state.viewJy = t.jy;
      state.viewJm = t.jm;
      pickDay(t.jd);
    });
    clearBtn.on('click', function () {
      $input.val('').removeData('apiDateTime');
      $input.trigger('change');
      $pop.remove();
      $(document).off('mousedown.jalaliDp');
    });
    okBtn.on('click', function () {
      if (!state.selected) return;
      const h = timeRow ? parseInt(timeRow.find('.jalali-dp-hour').val(), 10) || 0 : 0;
      const min = timeRow ? parseInt(timeRow.find('.jalali-dp-minute').val(), 10) || 0 : 0;
      const g = dates.jalaaliToGregorian(state.selected.jy, state.selected.jm, state.selected.jd);
      const d = host.moment.tz(
        { year: g.gy, month: g.gm - 1, day: g.gd, hour: h, minute: min },
        tz()
      ).toDate();
      syncInput($input, d, options);
      $input.trigger('change');
      $pop.remove();
      $(document).off('mousedown.jalaliDp');
    });

    const seed = options.initial || new Date();
    const parts = dates.partsFromGregorian(seed, tz());
    if (parts) {
      state.viewJy = parts.jy;
      state.viewJm = parts.jm;
      state.selected = { jy: parts.jy, jm: parts.jm, jd: parts.jd };
      state.hours = momentInTz(seed).hour();
      state.minutes = momentInTz(seed).minute();
    }
    if (timeRow) {
      timeRow.find('.jalali-dp-hour').val(state.hours);
      timeRow.find('.jalali-dp-minute').val(state.minutes);
    }
    paint();

    const off = $input.offset();
    $pop.css({ top: off.top + $input.outerHeight() + 4, left: off.left, minWidth: $input.outerWidth() });
    $('body').append($pop);

    $(document).on('mousedown.jalaliDp', function (ev) {
      if ($(ev.target).closest('.' + POPUP_CLASS + ', .jalali-date-proxy, .commonDate, .commonEditDate').length) return;
      $pop.remove();
      $(document).off('mousedown.jalaliDp');
    });

    return $pop;
  }

  dates.attachPicker = function ($input, options) {
    options = Object.assign({ dateOnly: false }, options || {});
    $input.attr('autocomplete', 'off').on('focus click', function (ev) {
      if (!dates.useJalali()) return;
      ev.preventDefault();
      $('.jalali-datepicker-popup').remove();
      buildPopup($input, options);
    });
    $input.on('keydown', function (ev) {
      if (ev.key === 'Enter') {
        const parsed = dates.parseJalaliDate($input.val());
        if (parsed) {
          const g = dates.gregorianDateFromJalali(parsed.jy, parsed.jm, parsed.jd, tz());
          syncInput($input, g, options);
          $input.trigger('change');
        }
      }
    });
  };

  dates.initCommonDateFields = function () {
    if (!dates.useJalali()) return;
    $('.commonDate, .commonEditDate').each(function () {
      const $el = $(this);
      if ($el.data('jalaliPicker')) return;
      $el.data('jalaliPicker', true);
      let initial = $el.data('gregorianDate');
      const raw = ($el.val() || '').trim();
      if (!initial && raw) {
        const api = dates.gregorianApiDateTimeFromDisplay(raw, tz());
        const m = host.moment(api, ['YYYY/MM/DD hh:mm A', 'YYYY-MM-DD HH:mm', host.moment.ISO_8601], true);
        if (m.isValid()) initial = m.toDate();
      }
      if (!initial) initial = new Date();
      syncInput($el, initial, { dateOnly: false });
      dates.attachPicker($el, { dateOnly: false, initial });
    });
  };
})(window.jQuery, window);