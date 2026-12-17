/**
 * ASPIRA — Enjin Terjemahan Antara Muka (Bahasa Melayu & English)
 * Menguruskan pilihan bahasa, localStorage, metadata dokumen & pendengar perubahan.
 */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'aspira_manifesto_lang';
  const SUPPORTED = ['ms', 'en'];
  const DEFAULT_LANG = 'ms';

  /** @type {'ms' | 'en'} */
  let currentLang = DEFAULT_LANG;
  /** @type {Record<string, any>} */
  let uiDict = {};
  /** @type {Set<(lang: 'ms' | 'en') => (void | Promise<void>)>} */
  const listeners = new Set();

  /** @returns {'ms' | 'en'} */
  function readStoredLanguage() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ms' || saved === 'en') {
        return saved;
      }
    } catch (_err) {
      // Abaikan jika localStorage disekat
    }
    return DEFAULT_LANG;
  }

  /** @param {'ms' | 'en'} lang */
  function saveLanguage(lang) {
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Abaikan jika localStorage disekat
    }
  }

  /** @param {Record<string, any>} uiTranslations */
  function init(uiTranslations) {
    uiDict = uiTranslations || {};
    currentLang = readStoredLanguage();
    applyDocumentMeta();
    return currentLang;
  }

  function getInitialLanguage() {
    return readStoredLanguage();
  }

  function getLanguage() {
    return currentLang;
  }

  /**
   * Mengambil teks mengikut bahasa semasa dengan sandaran ke Bahasa Melayu.
   * @param {unknown} value
   * @returns {string}
   */
  function t(value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      const record = /** @type {Record<string, unknown>} */ (value);
      const localized = record[currentLang];
      if (typeof localized === 'string' && localized.trim() !== '') {
        return localized;
      }
      const fallback = record[DEFAULT_LANG];
      if (currentLang !== DEFAULT_LANG && typeof fallback === 'string') {
        return fallback;
      }
    }
    return '';
  }

  /**
   * Mengambil label antara muka daripada kamus terjemahan menggunakan laluan titik.
   * @param {string} path
   * @param {string} [fallbackText]
   * @returns {string}
   */
  function ui(path, fallbackText) {
    const parts = String(path).split('.');
    /** @type {unknown} */
    let node = uiDict;
    for (const part of parts) {
      if (node && typeof node === 'object' && part in node) {
        node = /** @type {Record<string, unknown>} */ (node)[part];
      } else {
        return fallbackText || '';
      }
    }
    const resolved = t(node);
    return resolved || fallbackText || '';
  }

  function applyDocumentMeta() {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'ms';
    if (uiDict && uiDict.meta && uiDict.meta.title) {
      document.title = t(uiDict.meta.title);
    }
    if (uiDict && uiDict.meta && uiDict.meta.description) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute('content', t(uiDict.meta.description));
      }
    }
  }

  /** @param {string} lang */
  async function setLanguage(lang) {
    if ((lang !== 'ms' && lang !== 'en') || lang === currentLang) return;
    currentLang = lang;
    saveLanguage(lang);
    applyDocumentMeta();
    for (const cb of listeners) {
      try {
        await cb(currentLang);
      } catch (err) {
        console.error('Ralat pendengar bahasa:', err);
      }
    }
  }

  /** @param {(lang: 'ms' | 'en') => (void | Promise<void>)} callback */
  function onChange(callback) {
    if (typeof callback === 'function') {
      listeners.add(callback);
    }
    return () => listeners.delete(callback);
  }

  /** @type {Record<string, any>} */ (global).ASPIRA_I18N = {
    init,
    getInitialLanguage,
    getLanguage,
    setLanguage,
    t,
    ui,
    onChange,
    SUPPORTED
  };
})(window);
