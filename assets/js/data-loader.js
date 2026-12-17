/**
 * ASPIRA — Pemuat Data Berpusat V1.4 (Fail Manifesto Berasingan: manifesto-ms.json & manifesto-en.json)
 */

(function (global) {
  'use strict';

  const UI_JSON_PATH = 'data/ui-translations.json';
  /** @type {Record<string, string>} */
  const MANIFESTO_PATH_BY_LANG = {
    ms: 'data/manifesto-ms.json',
    en: 'data/manifesto-en.json'
  };
  const CANDIDATE_IMAGE_BASE = 'assets/images/candidates/';
  const CANDIDATE_PLACEHOLDER_PATH = 'assets/images/placeholders/candidate-placeholder.svg';

  /** @type {Map<string, any>} */
  const manifestoCache = new Map();
  /** @type {Map<string, Promise<{url: string | null, format: string, isFallback: boolean}>>} */
  const assetCache = new Map();
  /** @type {any} */
  let currentManifesto = null;
  let latestManifestoRequest = 0;
  /** @type {any} */
  let cachedUi = null;

  /** @param {string} url */
  async function fetchJson(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} semasa memuatkan ${url}`);
    }
    return response.json();
  }

  /**
   * Mendapatkan fail manifesto dengan sandaran Bahasa Melayu.
   * @param {string} targetLang
   * @returns {Promise<any>}
   */
  async function getManifestoForLanguage(targetLang) {
    if (manifestoCache.has(targetLang)) {
      return manifestoCache.get(targetLang);
    }

    try {
      const data = await fetchJson(MANIFESTO_PATH_BY_LANG[targetLang]);
      if (Array.isArray(data.candidates)) {
        data.candidates.sort(
          /** @param {any} a @param {any} b */
          (a, b) => (a.order ?? 999) - (b.order ?? 999)
        );
      }
      manifestoCache.set(targetLang, data);
      return data;
    } catch (err) {
      if (targetLang !== 'ms') {
        console.warn(`Gagal memuatkan manifesto-${targetLang}.json, menggunakan sandaran manifesto-ms.json.`, err);
        return getManifestoForLanguage('ms');
      }
      throw err;
    }
  }

  /** @param {string} lang */
  async function loadManifestoForLanguage(lang) {
    const targetLang = MANIFESTO_PATH_BY_LANG[lang] ? lang : 'ms';
    const request = ++latestManifestoRequest;
    const data = await getManifestoForLanguage(targetLang);

    // Respons yang lewat tidak boleh menukar data bahasa yang sudah dipilih semula.
    if (request === latestManifestoRequest) {
      currentManifesto = data;
    }
    return data;
  }

  /** @param {string} [initialLang] */
  async function loadInitialData(initialLang) {
    const [uiData, manifestoData] = await Promise.all([
      fetchJson(UI_JSON_PATH),
      loadManifestoForLanguage(initialLang || 'ms')
    ]);
    cachedUi = uiData;
    return { uiData, manifestoData };
  }

  /** @param {string} url @returns {Promise<boolean>} */
  function testImageUrl(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  /**
   * @param {string} preferredUrl
   * @param {string} fallbackUrl
   * @param {string | null} placeholderUrl
   */
  function resolveUrlPair(preferredUrl, fallbackUrl, placeholderUrl) {
    const cacheKey = `${preferredUrl}|${fallbackUrl}`;
    const existing = assetCache.get(cacheKey);
    if (existing) {
      return existing;
    }

    const promise = (async () => {
      if (preferredUrl && (await testImageUrl(preferredUrl))) {
        const format = preferredUrl.toLowerCase().endsWith('.png') ? 'png' : 'jpg';
        return { url: preferredUrl, format, isFallback: false };
      }

      if (fallbackUrl && (await testImageUrl(fallbackUrl))) {
        const format = fallbackUrl.toLowerCase().endsWith('.png') ? 'png' : 'jpg';
        return { url: fallbackUrl, format, isFallback: false };
      }

      return { url: placeholderUrl || null, format: 'placeholder', isFallback: true };
    })();

    assetCache.set(cacheKey, promise);
    return promise;
  }

  function resolvePartyLogo() {
    const logoCfg = currentManifesto && currentManifesto.party ? currentManifesto.party.logo : null;
    const preferred = (logoCfg && logoCfg.preferred) || 'assets/images/party/aspira.png';
    const fallback = (logoCfg && logoCfg.fallback) || 'assets/images/party/aspira.jpg';
    return resolveUrlPair(preferred, fallback, null);
  }

  /** @param {string} imageStem */
  function resolveCandidateImage(imageStem) {
    const stem = String(imageStem || '').trim();
    return resolveUrlPair(
      `${CANDIDATE_IMAGE_BASE}${stem}.png`,
      `${CANDIDATE_IMAGE_BASE}${stem}.jpg`,
      CANDIDATE_PLACEHOLDER_PATH
    );
  }

  /** @param {any} candidate */
  function getExternalManifestoUrl(candidate) {
    const value = candidate.externalManifestoUrl;
    if (typeof value !== 'string') return '';
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  }

  /**
   * @param {Element | null} wrapperEl
   * @param {any} candidate
   */
  async function hydrateCandidatePortrait(wrapperEl, candidate) {
    if (!(wrapperEl instanceof HTMLElement) || !candidate) return;
    const imgEl = wrapperEl.querySelector('.portrait-img');
    const placeholderEl = wrapperEl.querySelector('.portrait-placeholder');
    const i18n = /** @type {Record<string, any>} */ (global).ASPIRA_I18N;
    if (!(imgEl instanceof HTMLImageElement)) return;

    // Elakkan keadaan perlumbaan apabila pengguna mengklik slaid dengan pantas
    wrapperEl.dataset.pendingPortraitId = String(candidate.id || '');

    const result = await resolveCandidateImage(candidate.image);
    if (wrapperEl.dataset.pendingPortraitId !== String(candidate.id || '')) {
      return;
    }

    wrapperEl.classList.remove('portrait-is-png', 'portrait-is-jpg', 'portrait-is-placeholder');

    const altPrefix = i18n ? i18n.ui('placeholders.portraitAltPrefix', 'Potret rasmi') : 'Potret rasmi';
    const roleLabel = typeof candidate.role === 'string' ? candidate.role : '';

    if (!result.isFallback && result.url) {
      imgEl.src = result.url;
      imgEl.alt = `${altPrefix} ${candidate.name} — ${roleLabel}`;
      imgEl.hidden = false;
      if (placeholderEl instanceof HTMLElement) placeholderEl.hidden = true;
      wrapperEl.classList.add(result.format === 'png' ? 'portrait-is-png' : 'portrait-is-jpg');
    } else {
      imgEl.removeAttribute('src');
      imgEl.alt = '';
      imgEl.hidden = true;
      if (placeholderEl instanceof HTMLElement) placeholderEl.hidden = false;
      wrapperEl.classList.add('portrait-is-placeholder');
    }
  }

  async function hydratePartyLogos() {
    const slots = document.querySelectorAll('[data-party-logo-slot]');
    if (!slots.length) return;

    const result = await resolvePartyLogo();
    const i18n = /** @type {Record<string, any>} */ (global).ASPIRA_I18N;
    const altText = i18n ? i18n.ui('placeholders.partyLogoAlt', 'Logo Rasmi ASPIRA') : 'Logo Rasmi ASPIRA';

    slots.forEach((slot) => {
      const img = slot.querySelector('.party-logo-img');
      const fallback = slot.querySelector('.party-logo-fallback');
      if (!(img instanceof HTMLImageElement) || !(fallback instanceof HTMLElement)) return;

      if (!result.isFallback && result.url) {
        img.src = result.url;
        img.alt = altText;
        img.hidden = false;
        fallback.hidden = true;
        slot.classList.add('has-logo', `logo-${result.format}`);
      } else {
        img.removeAttribute('src');
        img.hidden = true;
        fallback.hidden = false;
        slot.classList.remove('has-logo', 'logo-png', 'logo-jpg');
      }
    });
  }

  /** @type {Record<string, any>} */ (global).ASPIRA_LOADER = {
    loadInitialData,
    loadManifestoForLanguage,
    getManifestoData: () => currentManifesto,
    getUiData: () => cachedUi,
    CANDIDATE_PLACEHOLDER_PATH,
    resolvePartyLogo,
    resolveCandidateImage,
    getExternalManifestoUrl,
    hydrateCandidatePortrait,
    hydratePartyLogos
  };
})(window);
