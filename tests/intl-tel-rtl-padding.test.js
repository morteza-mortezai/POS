const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

function loadIntlPaddingHelpers(w) {
  const core = fs.readFileSync('frontend/static/script/js/core/PosnicPro.js', 'utf8');
  const start = core.indexOf('PosnicPro.syncIntlTelPadding = function');
  const end = core.indexOf('// Outlet windows own their billing preferences');
  w.eval(core.slice(start, end));
}

test('RTL clears intl-tel-input inline padding after init and setCountry', () => {
  const dom = new JSDOM('<!DOCTYPE html><html dir="rtl"><body><input id="store_telephone" type="tel"></body></html>', {
    runScripts: 'outside-only',
    url: 'https://example.test'
  });
  try {
    const w = dom.window;
    w.$ = require('jquery')(w);
    w.PosnicPro = { i18n: { rtl: () => true } };
    w.eval(fs.readFileSync('frontend/static/script/js/intlTelInput.min.js', 'utf8'));
    loadIntlPaddingHelpers(w);
    const input = w.document.getElementById('store_telephone');
    const phone = w.intlTelInput(input, { initialCountry: 'ir', separateDialCode: true });
    w.PosnicPro.wireIntlTelRtlPadding(input, phone);
    assert.equal(input.style.paddingLeft, '');
    assert.equal(input.style.paddingRight, '');
    phone.setCountry('in');
    assert.equal(input.style.paddingLeft, '');
    assert.equal(input.style.paddingRight, '');
    phone.setNumber('+989121234567');
    assert.equal(input.style.paddingLeft, '');
  } finally {
    dom.window.close();
  }
});