'use strict';

/**
 * Jalali presentation layer for bootstrap-daterangepicker.
 * Calendars stay Gregorian internally (moment); labels use Jalali.
 */
(function ($, host) {
  if (!$ || !host.PosnicPro || !host.moment) return;

  const dates = host.PosnicPro.dates;

  function tz() {
    return host.PosnicPro.timeZone ? host.PosnicPro.timeZone() : 'Asia/Tehran';
  }

  function formatPicker(picker) {
    return dates.formatMomentRange(picker.startDate, picker.endDate, { timeZone: tz() });
  }

  function patchLocale() {
    if (!dates.useJalali() || !$.fn.daterangepicker || $.fn.daterangepicker.__jalaliPatched) return;
    $.fn.daterangepicker.__jalaliPatched = true;
    const proto = $.fn.daterangepicker.Constructor && $.fn.daterangepicker.Constructor.prototype;
    if (!proto) return;
    const origUpdate = proto.updateView;
    if (typeof origUpdate === 'function') {
      proto.updateView = function () {
        const ret = origUpdate.apply(this, arguments);
        try {
          if (dates.useJalali() && this.container) {
            this.container.addClass('jalali-daterange-active');
          }
        } catch (e) {
          /* ignore */
        }
        return ret;
      };
    }
  }

  dates.decorateRangeApply = function ($field, picker) {
    if (!dates.useJalali()) return;
    const jalali = formatPicker(picker);
    const $span = $field.find('span[data-toggle="tooltip"]').prev('span');
    if ($span.length) {
      const key = $span.text();
      $field.children('span').first().find('span[data-toggle="tooltip"]').attr('data-original-title', jalali);
    }
    $field.attr('data-jalali-title', jalali);
  };

  dates.paintDashboardPickers = function () {
    if (!dates.useJalali()) return;
    patchLocale();
    $('.daterange-timepicker, .daterange-timepicker-all, .report-period').each(function () {
      const $f = $(this);
      const picker = $f.data('daterangepicker');
      if (!picker) return;
      const jalali = formatPicker(picker);
      $f.attr('data-jalali-title', jalali);
      const tip = $f.find('span[data-toggle="tooltip"]');
      if (tip.length) tip.attr('data-original-title', jalali);
    });
  };

  dates.initDashboardDatePickers = function () {
    if (!dates.useJalali()) return false;
    patchLocale();
    return true;
  };

  $(document).on('apply.daterangepicker', function (ev, picker) {
    if (!dates.useJalali()) return;
    const $t = $(ev.target);
    const greg = `${picker.startDate.format('YYYY/MM/DD h:mm A')} - ${picker.endDate.format('YYYY/MM/DD h:mm A')}`;
    $t.val(greg);
    $t.data('jalaliRange', formatPicker(picker));
    const label = picker.chosenLabel || 'Custom';
    const jalali = formatPicker(picker);
    if ($t.hasClass('daterange-timepicker') || $t.hasClass('daterange-timepicker-all') || $t.hasClass('report-period')) {
      const cap = label === 'Custom' || label === 'Custom range' ? jalali : label;
      if ($t.hasClass('report-period')) {
        $t.data('reportPeriod', cap);
        $t.children('span').empty().append($('<span>').text(cap), $('<span data-toggle="tooltip">').attr('data-original-title', jalali));
      } else {
        $t.children('span').first().html('<span>' + cap + '</span>&nbsp;&nbsp;<span data-toggle="tooltip" data-placement="bottom" data-original-title="' + jalali + '"><i class="feather icon-help-circle setfeather_font"></i></span>');
      }
    }
  });
})(window.jQuery, window);