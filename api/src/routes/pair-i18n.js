/* Pairing page interface translations; QR URLs stay in the markup. */
(() => {
  'use strict';
  const base = new URL('locales/', document.currentScript.src);
  let language = 'en',
    pack = {},
    generation = 0;
  const normalize = (text) => String(text).replace(/\s+/g, ' ').trim();
  function t(source) {
    const key = normalize(source);
    return Object.prototype.hasOwnProperty.call(pack, key) ? pack[key] : source;
  }
  const entries = [];
  function load(url) {
    return fetch(url).then((response) => {
      if (!response.ok) throw Error('Translation unavailable');
      return response.json();
    });
  }
  function capture(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,textarea,[translate="no"]')) continue;
      const source = normalize(node.nodeValue);
      if (!source || !/[a-zA-Z]/.test(source)) continue;
      entries.push({ node, source, previous: node.nodeValue });
    }
    const title = document.querySelector('title');
    if (title && title.textContent) {
      const source = normalize(title.textContent);
      entries.push({ node: title, source, previous: title.textContent, title: true });
    }
  }
  function apply() {
    for (const entry of entries) {
      const { node, source, previous, title } = entry;
      if (!node.isConnected) continue;
      const current = title ? node.textContent : node.nodeValue;
      if (current !== previous) continue;
      const value = t(source);
      if (title) node.textContent = value;
      else node.nodeValue = previous.match(/^\s*/)[0] + value + previous.match(/\s*$/)[0];
      entry.previous = title ? node.textContent : node.nodeValue;
    }
    document.documentElement.lang = language;
    document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb)/.test(language)
      ? 'rtl'
      : 'ltr';
  }
  async function setLanguage(code) {
    const request = ++generation;
    code = String(code || 'en')
      .toLowerCase()
      .replace('_', '-');
    if (!/^[a-z]{2}(?:-[a-z]{2})?$/.test(code)) code = 'en';
    code = { 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW', zh: 'zh-CN', no: 'nb' }[code] || code;
    let next = {};
    try {
      if (code !== 'en') {
        next = await load(new URL(code + '.json', base));
      }
    } catch (_) {
      /* Missing packs keep readable English. */
    }
    if (request !== generation) return;
    language = code;
    pack = next;
    apply();
  }
  let stored = '';
  try {
    stored =
      localStorage.getItem('posnic.display.language') ||
      localStorage.getItem('language_code') ||
      (localStorage.getItem('language_herf') || '').split('_')[0];
  } catch (_) {}
  const fallback =
    document.documentElement.getAttribute('data-fallback-lang') ||
    (navigator.language || 'en').split('-')[0];
  const code = new URLSearchParams(location.search).get('lang') || stored || fallback;
  capture(document.body);
  void setLanguage(code);
})();
