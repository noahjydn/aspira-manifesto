/**
 * ASPIRA — Skrip Utama Laman Web (V1.4 Fail Manifesto Bahasa Berasingan + Sifar Diagnostik JS)
 */

(function (global) {
  'use strict';

  /** @type {Record<string, string>} */
  const PILLAR_ICONS = {
    'women-safety':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    'freedom-of-expression':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    'welfare-facilities':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/></svg>',
    'health-wellbeing':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
    'sports-recreation':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
  };

  /** Kamus sandaran antara muka apabila fail JSON disekat oleh protokol file://. */
  const SHELL_FALLBACK_UI = {
    meta: {
      title: {
        ms: 'ASPIRA — Manifesto Rasmi Pilihan Raya Kampus UNISEL 2026/2027',
        en: 'ASPIRA — Official Manifesto UNISEL Campus Election 2026/2027'
      }
    },
    navigation: {
      ariaLabel: { ms: 'Navigasi Utama', en: 'Main Navigation' },
      home: { ms: 'Utama', en: 'Home' },
      candidates: { ms: 'Kenali Calon', en: 'Meet the Candidates' },
      pillars: { ms: '5 Teras', en: '5 Pillars' },
      leadership: { ms: 'Majlis Tertinggi', en: 'Executive Council' },
      faculty: { ms: 'Calon Fakulti', en: 'Faculty Candidates' },
      viewCandidatesCta: { ms: 'Lihat Calon', en: 'View Candidates' },
      openMobileMenu: { ms: 'Buka menu navigasi', en: 'Open navigation menu' },
      closeMobileMenu: { ms: 'Tutup menu navigasi', en: 'Close navigation menu' },
      languageGroupAria: { ms: 'Pemilihan Bahasa', en: 'Language Selection' }
    },
    hero: {
      logoSubtext: { ms: 'UNISEL 2026/2027', en: 'UNISEL 2026/2027' },
      badge: {
        ms: 'Majlis Perwakilan Pelajar UNISEL • Pilihan Raya Kampus Sesi 2026/2027',
        en: 'UNISEL Student Representative Council • Campus Election 2026/2027 Session'
      },
      headlinePrefix: { ms: 'KEKALKAN', en: 'SUSTAIN' },
      headlineAccent: { ms: 'KEHEBATAN', en: 'EXCELLENCE' },
      primaryCta: { ms: 'Kenali Barisan Calon', en: 'Meet the Candidates' },
      secondaryCta: { ms: 'Terokai 5 Teras Aku Janji', en: 'Explore Five Core Commitments' }
    },
    sections: {
      showcaseEyebrow: { ms: 'Pembentangan Calon ASPIRA', en: 'ASPIRA Candidate Presentation' },
      showcaseTitle: { ms: 'KENALI BARISAN CALON ASPIRA', en: 'MEET THE ASPIRA CANDIDATES' },
      showcaseSubtitle: {
        ms: 'Satu aspirasi, pelbagai suara, bersama memperjuangkan kesejahteraan mahasiswa.',
        en: 'One aspiration, diverse voices, united in championing student well-being.'
      },
      pillarsEyebrow: { ms: 'Komitmen Parti ASPIRA', en: 'ASPIRA Party Commitments' },
      pillarsSubtitle: {
        ms: 'Lima teras utama yang menjadi tunjang perjuangan ASPIRA demi kebajikan, keselamatan dan kesejahteraan mahasiswa UNISEL.',
        en: "Five core pillars forming the foundation of ASPIRA's advocacy for the welfare, safety, and well-being of UNISEL students."
      },
      leadershipEyebrow: { ms: 'Peneraju Utama', en: 'Principal Leadership' },
      leadershipTitle: { ms: 'Calon Presiden & Timbalan Presiden', en: 'Presidential & Deputy Presidential Candidates' },
      leadershipSubtitle: {
        ms: 'Kepimpinan yang komited membawa suara mahasiswa terus kepada pihak pengurusan universiti.',
        en: 'Leadership committed to conveying student voices directly to the university management.'
      },
      facultyEyebrow: { ms: 'Suara Setiap Fakulti', en: 'Voice of Every Faculty' },
      facultyTitle: { ms: 'Calon Kerusi Fakulti', en: 'Faculty Representative Candidates' },
      facultySubtitle: {
        ms: 'Tapis mengikut fakulti di bawah untuk meneliti komitmen manifesto setiap calon FESS, FBA dan FCVAC.',
        en: 'Filter by faculty below to explore the manifesto commitments of each FESS, FBA, and FCVAC candidate.'
      },
      closingEyebrow: { ms: 'Bersama Membina Kampus Sejahtera', en: 'Together Building a Thriving Campus' },
      closingTitle: { ms: 'Aspirasi Mahasiswa, Amanah Bersama', en: 'Student Aspirations, Shared Trust' },
      closingDescription: {
        ms: 'Teliti setiap teras dan cadangan manifesto yang dikemukakan oleh barisan calon ASPIRA bagi Pilihan Raya Kampus Sesi 2026/2027.',
        en: 'Explore every pillar and manifesto proposal put forward by the ASPIRA candidate line-up for the 2026/2027 Campus Election.'
      },
      footerCouncilTitle: { ms: 'ASPIRA • MAJLIS PERWAKILAN PELAJAR UNISEL', en: 'ASPIRA • UNISEL STUDENT REPRESENTATIVE COUNCIL' },
      footerMeta: {
        ms: 'Laman Web Manifesto Rasmi • Pilihan Raya Kampus Sesi 2026/2027',
        en: 'Official Manifesto Website • Campus Election 2026/2027 Session'
      },
      footerDisclaimer: {
        ms: 'Semua inisiatif dan cadangan di dalam laman web ini merupakan komitmen manifesto kempen calon dan bukan portal pentadbiran rasmi universiti.',
        en: 'All initiatives and proposals on this website represent candidate campaign manifesto commitments and this is not an official university administrative portal.'
      }
    },
    buttons: {
      replayShowcase: { ms: 'Ulang Semula Showcase Calon', en: 'Replay Candidate Showcase' },
      backToTop: { ms: 'Kembali ke Atas', en: 'Back to Top' }
    },
    errors: {
      dataLoadTitle: {
        ms: 'Pratonton Terhad Melalui Protokol file:// — Data Manifesto JSON Disekat Pelayar',
        en: 'Limited Preview via file:// Protocol — Browser Blocked Manifesto JSON Files'
      },
      dataLoadMessage: {
        ms: 'Pelayar menyekat pemuatan data/manifesto-ms.json dan data/manifesto-en.json apabila index.html dibuka terus melalui file://. Untuk pratonton penuh dwibahasa, sila klik dua kali PREVIEW_LOCAL.bat (Windows) atau jalankan python -m http.server 8000, atau muat naik ke GitHub Pages.',
        en: 'Your browser blocks loading data/manifesto-ms.json and data/manifesto-en.json when opening index.html directly via file://. For the full bilingual experience, double-click PREVIEW_LOCAL.bat (Windows), run python -m http.server 8000, or host on GitHub Pages.'
      }
    }
  };

  /** @returns {Element} */
  function createScrollIcon() {
    const span = document.createElement('span');
    span.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1m2 13a2 2 0 0 1-2-2V7m2 13a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M7 8h6"/><path d="M7 12h6"/><path d="M7 16h4"/></svg>';
    return /** @type {Element} */ (span.firstElementChild);
  }

  /** @returns {Element} */
  function createChevronIcon() {
    const span = document.createElement('span');
    span.innerHTML =
      '<svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    return /** @type {Element} */ (span.firstElementChild);
  }

  let activeFacultyFilter = 'ALL';
  let dataLoadFailed = false;
  /** @type {Set<string>} */
  const expandedPanels = new Set();

  /** @returns {Record<string, any>} */
  function winApi() {
    return /** @type {Record<string, any>} */ (global);
  }

  /**
   * @param {any} candidate
   * @param {boolean} isCompact
   * @param {boolean} isIvoryBackdrop
   */
  function createPortraitElement(candidate, isCompact, isIvoryBackdrop) {
    const loader = winApi().ASPIRA_LOADER;
    const i18n = winApi().ASPIRA_I18N;

    const stage = document.createElement('div');
    stage.className = `portrait-stage ${isCompact ? 'portrait-stage--compact' : ''}`;
    stage.dataset.candidatePortrait = String(candidate.id || '');

    const backdrop = document.createElement('div');
    backdrop.className = `portrait-backdrop ${isIvoryBackdrop ? 'portrait-backdrop--ivory' : ''}`;

    const figure = document.createElement('div');
    figure.className = 'portrait-figure';

    const img = document.createElement('img');
    img.className = 'portrait-img';
    img.loading = 'lazy';
    img.hidden = true;
    img.alt = `${i18n.ui('placeholders.portraitAltPrefix', 'Potret rasmi')} ${candidate.name}`;

    const placeholder = document.createElement('div');
    placeholder.className = 'portrait-placeholder';

    const svgImg = document.createElement('img');
    svgImg.src = loader.CANDIDATE_PLACEHOLDER_PATH;
    svgImg.alt = '';
    svgImg.setAttribute('aria-hidden', 'true');

    const badge = document.createElement('span');
    badge.className = 'portrait-placeholder-badge';
    badge.textContent = i18n.ui('placeholders.candidatePhoto', 'Foto Calon');

    placeholder.appendChild(svgImg);
    placeholder.appendChild(badge);
    figure.appendChild(img);
    figure.appendChild(placeholder);
    stage.appendChild(backdrop);
    stage.appendChild(figure);

    return stage;
  }

  /**
   * @param {any[]} manifesto
   * @param {boolean} isDarkTheme
   */
  function createManifestoListElement(manifesto, isDarkTheme) {
    const ul = document.createElement('ul');
    ul.className = 'manifesto-list';

    manifesto.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = `manifesto-item ${isDarkTheme ? 'manifesto-item--dark' : ''}`;

      const num = document.createElement('span');
      num.className = 'manifesto-item-num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = String(idx + 1);

      const contentDiv = document.createElement('div');
      const titleSpan = document.createElement('span');
      titleSpan.className = 'manifesto-item-title';
      titleSpan.textContent = item.title;

      const descP = document.createElement('p');
      descP.className = 'manifesto-item-desc';
      descP.textContent = item.description;

      contentDiv.appendChild(titleSpan);
      contentDiv.appendChild(descP);
      li.appendChild(num);
      li.appendChild(contentDiv);
      ul.appendChild(li);
    });

    return ul;
  }

  /**
   * @param {number} candidateCount
   * @param {boolean} isOpen
   */
  function getAccordionLabel(candidateCount, isOpen) {
    const i18n = winApi().ASPIRA_I18N;
    const actionText = isOpen
      ? i18n.ui('buttons.closeManifesto', 'Tutup Manifesto')
      : i18n.ui('buttons.readManifesto', 'Baca Manifesto');
    const unitText = i18n.ui('filters.pillarsCountLabel', 'Teras');
    return `${actionText} (${candidateCount} ${unitText})`;
  }

  function updateStaticTranslations() {
    const loader = winApi().ASPIRA_LOADER;
    const i18n = winApi().ASPIRA_I18N;
    const manifestoData = loader ? loader.getManifestoData() : null;

    const navEl = document.querySelector('.site-nav');
    if (navEl) navEl.setAttribute('aria-label', i18n.ui('navigation.ariaLabel', 'Navigasi Utama'));

    document.querySelectorAll('[data-ui-key]').forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const key = el.dataset.uiKey;
      if (key) el.textContent = i18n.ui(key, el.textContent || '');
    });

    document.querySelectorAll('[data-ui-aria-key]').forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const key = el.dataset.uiAriaKey;
      if (key) el.setAttribute('aria-label', i18n.ui(key, el.getAttribute('aria-label') || ''));
    });

    /**
     * @param {string} id
     * @param {string} uiKey
     */
    const setUiById = (id, uiKey) => {
      const el = document.getElementById(id);
      if (el) el.textContent = i18n.ui(uiKey, el.textContent || '');
    };

    setUiById('hero-logo-sub', 'hero.logoSubtext');
    setUiById('hero-badge', 'hero.badge');
    setUiById('hero-h1-prefix', 'hero.headlinePrefix');
    setUiById('hero-h1-accent', 'hero.headlineAccent');

    setUiById('showcase-eyebrow', 'sections.showcaseEyebrow');
    setUiById('heading-showcase', 'sections.showcaseTitle');
    setUiById('showcase-subtitle', 'sections.showcaseSubtitle');

    setUiById('pillars-eyebrow', 'sections.pillarsEyebrow');
    setUiById('pillars-subtitle', 'sections.pillarsSubtitle');

    const pillarsHeading = document.getElementById('heading-teras');
    if (pillarsHeading) {
      if (manifestoData && manifestoData.party && manifestoData.party.manifestoTitle) {
        pillarsHeading.textContent = manifestoData.party.manifestoTitle;
      } else {
        pillarsHeading.textContent = i18n.getLanguage() === 'en' ? 'FIVE CORE COMMITMENTS' : '5 TERAS AKU JANJI';
      }
    }

    setUiById('leadership-eyebrow', 'sections.leadershipEyebrow');
    setUiById('heading-leadership', 'sections.leadershipTitle');
    setUiById('leadership-subtitle', 'sections.leadershipSubtitle');

    setUiById('faculty-eyebrow', 'sections.facultyEyebrow');
    setUiById('heading-faculty', 'sections.facultyTitle');
    setUiById('faculty-subtitle', 'sections.facultySubtitle');

    setUiById('closing-eyebrow', 'sections.closingEyebrow');
    setUiById('heading-closing', 'sections.closingTitle');
    setUiById('closing-description', 'sections.closingDescription');

    setUiById('footer-council-title', 'sections.footerCouncilTitle');
    setUiById('footer-meta', 'sections.footerMeta');
    setUiById('footer-disclaimer', 'sections.footerDisclaimer');

    if (dataLoadFailed) {
      setUiById('data-error-title', 'errors.dataLoadTitle');
      setUiById('data-error-message', 'errors.dataLoadMessage');
    }

    if (loader) {
      loader.hydratePartyLogos();
    }
  }

  function renderPillars() {
    const container = document.getElementById('pillars-grid');
    const loader = winApi().ASPIRA_LOADER;
    const data = loader ? loader.getManifestoData() : null;
    const pillars = data && data.party ? data.party.pillars : null;
    if (!container || !Array.isArray(pillars)) return;

    container.innerHTML = '';
    pillars.forEach(
      /** @param {any} pillar @param {number} idx */
      (pillar, idx) => {
        const article = document.createElement('article');
        article.className = 'pillar-card reveal is-visible';

        const corner = document.createElement('div');
        corner.className = 'pillar-corner';
        corner.setAttribute('aria-hidden', 'true');

        const top = document.createElement('div');
        top.className = 'pillar-top';

        const num = document.createElement('span');
        num.className = 'pillar-num';
        num.textContent = String(idx + 1).padStart(2, '0');

        const iconWrap = document.createElement('span');
        iconWrap.className = 'pillar-icon';
        iconWrap.innerHTML = PILLAR_ICONS[pillar.id] || '';

        top.appendChild(num);
        top.appendChild(iconWrap);

        const h3 = document.createElement('h3');
        h3.className = 'pillar-title';
        h3.textContent = pillar.title;

        const p = document.createElement('p');
        p.className = 'pillar-desc';
        p.textContent = pillar.description;

        article.appendChild(corner);
        article.appendChild(top);
        article.appendChild(h3);
        article.appendChild(p);
        container.appendChild(article);
      }
    );
  }

  function renderLeadershipCandidates() {
    const container = document.getElementById('top-candidates-container');
    const loader = winApi().ASPIRA_LOADER;
    const i18n = winApi().ASPIRA_I18N;
    const data = loader ? loader.getManifestoData() : null;
    if (!container || !data || !Array.isArray(data.candidates)) return;

    container.innerHTML = '';
    const leaders = data.candidates.filter(
      /** @param {any} c */
      (c) => c.category === 'leadership'
    );

    leaders.forEach(
      /** @param {any} candidate */
      (candidate) => {
        const panelId = `manifesto-panel-${candidate.id}`;
        const isOpen = expandedPanels.has(panelId);

        const article = document.createElement('article');
        article.id = `card-${candidate.id}`;
        article.className = 'leadership-card reveal is-visible';

        const topBar = document.createElement('div');
        topBar.className = 'leadership-top-bar';
        topBar.setAttribute('aria-hidden', 'true');

        const roleBadge = document.createElement('span');
        roleBadge.className = 'leadership-role-badge';
        roleBadge.textContent = candidate.role;

        const portrait = createPortraitElement(candidate, false, false);

        const h3 = document.createElement('h3');
        h3.className = 'leadership-name';
        h3.textContent = candidate.name;

        const meta = document.createElement('p');
        meta.className = 'leadership-subtitle';
        meta.textContent = i18n.ui('sections.leadershipCandidateMeta', 'Majlis Perwakilan Pelajar UNISEL • Sesi 2026/2027');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'manifesto-toggle-btn manifesto-toggle-btn--gold';
        btn.setAttribute('aria-expanded', String(isOpen));
        btn.setAttribute('aria-controls', panelId);
        btn.dataset.accordionTarget = panelId;
        btn.dataset.manifestoCount = String(candidate.manifesto.length);

        const labelWrap = document.createElement('span');
        labelWrap.className = 'manifesto-toggle-label';
        labelWrap.appendChild(createScrollIcon());
        const labelText = document.createElement('span');
        labelText.className = 'manifesto-toggle-text';
        labelText.textContent = getAccordionLabel(candidate.manifesto.length, isOpen);
        labelWrap.appendChild(labelText);

        const chevron = createChevronIcon();
        if (isOpen) chevron.classList.add('rotated');

        btn.appendChild(labelWrap);
        btn.appendChild(chevron);

        const panel = document.createElement('div');
        panel.id = panelId;
        panel.className = `accordion-content ${isOpen ? 'open' : ''}`;
        const inner = document.createElement('div');
        inner.className = 'accordion-inner';
        inner.appendChild(createManifestoListElement(candidate.manifesto, true));
        panel.appendChild(inner);

        article.appendChild(topBar);
        article.appendChild(roleBadge);
        article.appendChild(portrait);
        article.appendChild(h3);
        article.appendChild(meta);
        article.appendChild(btn);
        article.appendChild(panel);
        container.appendChild(article);

        loader.hydrateCandidatePortrait(portrait, candidate);
      }
    );
  }

  function renderFacultyTabs() {
    const tabsContainer = document.getElementById('faculty-tabs');
    const loader = winApi().ASPIRA_LOADER;
    const data = loader ? loader.getManifestoData() : null;
    const i18n = winApi().ASPIRA_I18N;
    if (!tabsContainer || !data || !Array.isArray(data.faculties)) return;

    const facultyCandidates = data.candidates.filter(
      /** @param {any} c */
      (c) => c.category === 'faculty'
    );
    const tabs = [
      { code: 'ALL', label: i18n.ui('filters.allFaculties', 'SEMUA FAKULTI'), count: facultyCandidates.length },
      ...data.faculties.map(
        /** @param {any} f */
        (f) => ({
          code: f.code,
          label: f.code,
          title: f.name,
          count: facultyCandidates.filter(
            /** @param {any} c */
            (c) => c.faculty === f.code
          ).length
        })
      )
    ];

    tabsContainer.innerHTML = '';
    tabsContainer.setAttribute('aria-label', i18n.ui('filters.ariaLabel', 'Penapis Fakulti'));

    tabs.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `faculty-tab ${tab.code === activeFacultyFilter ? 'is-active' : ''}`;
      btn.dataset.faculty = tab.code;
      btn.setAttribute('aria-pressed', String(tab.code === activeFacultyFilter));
      if (tab.title && tab.title !== tab.label) btn.title = tab.title;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = tab.label;

      const countSpan = document.createElement('span');
      countSpan.className = 'faculty-tab-count';
      countSpan.textContent = String(tab.count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);
      tabsContainer.appendChild(btn);
    });
  }

  /** @param {string} filterCode */
  function renderFacultyCandidates(filterCode) {
    const container = document.getElementById('faculty-candidates-container');
    const loader = winApi().ASPIRA_LOADER;
    const i18n = winApi().ASPIRA_I18N;
    const data = loader ? loader.getManifestoData() : null;
    if (!container || !data || !Array.isArray(data.faculties)) return;

    activeFacultyFilter = filterCode;
    const visibleFaculties =
      filterCode === 'ALL'
        ? data.faculties
        : data.faculties.filter(
            /** @param {any} f */
            (f) => f.code === filterCode
          );

    container.innerHTML = '';

    visibleFaculties.forEach(
      /** @param {any} facultyObj */
      (facultyObj) => {
        const code = facultyObj.code;
        const facultyName = facultyObj.name || code;
        const members = data.candidates.filter(
          /** @param {any} c */
          (c) => c.faculty === code
        );
        if (!members.length) return;

        const section = document.createElement('section');
        section.className = 'faculty-group faculty-group-enter';
        section.setAttribute('aria-labelledby', `heading-faculty-${code}`);

        const header = document.createElement('div');
        header.className = 'faculty-group-header';

        const pill = document.createElement('span');
        pill.className = 'faculty-group-pill';
        pill.textContent = `${i18n.ui('filters.facultySeatBadge', 'KERUSI FAKULTI')} • ${members.length} ${i18n.ui('filters.candidatesUnit', 'CALON')}`;

        const h3 = document.createElement('h3');
        h3.id = `heading-faculty-${code}`;
        h3.className = 'faculty-group-title';
        h3.textContent = code;

        if (facultyName !== code) {
          const sub = document.createElement('span');
          sub.className = 'faculty-group-sub';
          sub.textContent = ` — ${facultyName}`;
          h3.appendChild(sub);
        }

        header.appendChild(pill);
        header.appendChild(h3);

        const grid = document.createElement('div');
        grid.className = members.length === 2 ? 'faculty-grid faculty-grid--two' : 'faculty-grid';
        if (code === 'FESS' && members.length !== 2) grid.classList.add('faculty-grid--fess');

        members.forEach(
          /** @param {any} candidate */
          (candidate) => {
            const panelId = `manifesto-panel-${candidate.id}`;
            const isOpen = expandedPanels.has(panelId);

            const card = document.createElement('article');
            card.id = `card-${candidate.id}`;
            card.className = 'ornate-card';

            const tag = document.createElement('span');
            tag.className = 'card-faculty-tag';
            tag.textContent = candidate.faculty;

            const portrait = createPortraitElement(candidate, true, true);

            const body = document.createElement('div');
            body.className = 'card-body';

            const h4 = document.createElement('h4');
            h4.className = 'card-name';
            h4.textContent = candidate.name;

            const roleMeta = document.createElement('p');
            roleMeta.className = 'card-role-meta';
            roleMeta.textContent = `${candidate.role} • ${facultyName}`;

            body.appendChild(h4);
            body.appendChild(roleMeta);

            if (candidate.branding && candidate.branding.name) {
              const externalUrl = loader.getExternalManifestoUrl(candidate);
              const brandingBox = document.createElement(externalUrl ? 'a' : 'div');
              brandingBox.className = 'candidate-branding';

              const bTitle = document.createElement('span');
              bTitle.className = 'candidate-branding-title';
              bTitle.textContent = candidate.branding.name;
              brandingBox.appendChild(bTitle);

              if (candidate.branding.slogan) {
                const bSlogan = document.createElement('span');
                bSlogan.className = 'candidate-branding-slogan';
                bSlogan.textContent = candidate.branding.slogan;
                brandingBox.appendChild(bSlogan);
              }
              if (brandingBox instanceof HTMLAnchorElement) {
                const action = i18n.ui('buttons.exploreExternalManifesto', 'Terokai Manifesto Lengkap');
                const opensInNewTab = i18n.ui('buttons.opensInNewTab', 'dibuka dalam tab baharu');
                brandingBox.classList.add('candidate-branding--link');
                brandingBox.href = externalUrl;
                brandingBox.target = '_blank';
                brandingBox.rel = 'noopener noreferrer';
                brandingBox.setAttribute('aria-label', `${action} — ${candidate.branding.name} (${opensInNewTab})`);

                const actionText = document.createElement('span');
                actionText.className = 'manifesto-external-action';
                const icon = document.createElement('span');
                icon.setAttribute('aria-hidden', 'true');
                icon.textContent = '↗';
                actionText.append(action, icon);
                brandingBox.appendChild(actionText);
              }
              body.appendChild(brandingBox);
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'manifesto-toggle-btn';
            btn.setAttribute('aria-expanded', String(isOpen));
            btn.setAttribute('aria-controls', panelId);
            btn.dataset.accordionTarget = panelId;
            btn.dataset.manifestoCount = String(candidate.manifesto.length);

            const labelWrap = document.createElement('span');
            labelWrap.className = 'manifesto-toggle-label';
            labelWrap.appendChild(createScrollIcon());
            const labelText = document.createElement('span');
            labelText.className = 'manifesto-toggle-text';
            labelText.textContent = getAccordionLabel(candidate.manifesto.length, isOpen);
            labelWrap.appendChild(labelText);

            const chevron = createChevronIcon();
            if (isOpen) chevron.classList.add('rotated');

            btn.appendChild(labelWrap);
            btn.appendChild(chevron);

            const panel = document.createElement('div');
            panel.id = panelId;
            panel.className = `accordion-content ${isOpen ? 'open' : ''}`;
            const inner = document.createElement('div');
            inner.className = 'accordion-inner';
            inner.appendChild(createManifestoListElement(candidate.manifesto, false));
            panel.appendChild(inner);

            body.appendChild(btn);
            body.appendChild(panel);

            card.appendChild(tag);
            card.appendChild(portrait);
            card.appendChild(body);
            grid.appendChild(card);

            loader.hydrateCandidatePortrait(portrait, candidate);
          }
        );

        section.appendChild(header);
        section.appendChild(grid);
        container.appendChild(section);
      }
    );

    renderFacultyTabs();
  }

  /**
   * @param {string} panelId
   * @param {boolean} open
   */
  function setAccordionState(panelId, open) {
    const panel = document.getElementById(panelId);
    const btn = document.querySelector(`[data-accordion-target="${panelId}"]`);
    if (!panel || !(btn instanceof HTMLElement)) return;

    if (open) {
      expandedPanels.add(panelId);
    } else {
      expandedPanels.delete(panelId);
    }

    panel.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    const count = Number(btn.dataset.manifestoCount || 0);
    const textEl = btn.querySelector('.manifesto-toggle-text');
    if (textEl) {
      textEl.textContent = getAccordionLabel(count, open);
    }
    const chevron = btn.querySelector('.chevron-icon');
    if (chevron) {
      chevron.classList.toggle('rotated', open);
    }
  }

  function setupAccordionDelegation() {
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const btn = event.target.closest('[data-accordion-target]');
      if (!(btn instanceof HTMLElement)) return;
      const panelId = btn.dataset.accordionTarget;
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      if (!panel) return;
      setAccordionState(panelId, !panel.classList.contains('open'));
    });
  }

  function setupFacultyTabsDelegation() {
    const tabsContainer = document.getElementById('faculty-tabs');
    if (!tabsContainer) return;

    tabsContainer.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const tab = event.target.closest('.faculty-tab');
      if (!(tab instanceof HTMLElement)) return;
      renderFacultyCandidates(tab.dataset.faculty || 'ALL');
    });
  }

  /** @param {string} candidateId */
  function navigateToCandidateCard(candidateId) {
    const loader = winApi().ASPIRA_LOADER;
    const data = loader ? loader.getManifestoData() : null;
    if (!data) return;
    const candidate = data.candidates.find(
      /** @param {any} c */
      (c) => c.id === candidateId
    );
    if (!candidate) return;

    if (candidate.category === 'faculty' && activeFacultyFilter !== 'ALL' && activeFacultyFilter !== candidate.faculty) {
      renderFacultyCandidates('ALL');
    }

    const card = document.getElementById(`card-${candidateId}`);
    const panelId = `manifesto-panel-${candidateId}`;
    if (!card) return;

    setAccordionState(panelId, true);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('is-highlighted');
    global.setTimeout(() => {
      card.classList.remove('is-highlighted');
    }, 1800);
  }

  function syncMobileMenuAria() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const i18n = winApi().ASPIRA_I18N;
    if (!menuBtn || !drawer || !i18n) return;

    const isOpen = drawer.classList.contains('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute(
      'aria-label',
      isOpen
        ? i18n.ui('navigation.closeMobileMenu', 'Tutup menu navigasi')
        : i18n.ui('navigation.openMobileMenu', 'Buka menu navigasi')
    );
  }

  function setupLanguageSwitcher() {
    const i18n = winApi().ASPIRA_I18N;
    const loader = winApi().ASPIRA_LOADER;
    const switcher = document.getElementById('lang-switcher');
    if (!(switcher instanceof HTMLElement) || !i18n || !loader) return;

    /** @param {string} lang */
    function syncSwitcherUI(lang) {
      if (!(switcher instanceof HTMLElement)) return;
      switcher.dataset.activeLang = lang;
      switcher.querySelectorAll('.lang-btn').forEach((btn) => {
        if (!(btn instanceof HTMLElement)) return;
        const isCurrent = btn.dataset.lang === lang;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });
    }

    syncSwitcherUI(i18n.getLanguage());

    switcher.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const btn = event.target.closest('.lang-btn');
      if (!(btn instanceof HTMLElement) || !btn.dataset.lang) return;
      i18n.setLanguage(btn.dataset.lang);
    });

    let languageSwitchToken = 0;

    i18n.onChange(
      /** @param {string} newLang */
      async (newLang) => {
        const requestToken = ++languageSwitchToken;
        const savedScrollY = global.scrollY;
        syncSwitcherUI(newLang);

        document.body.classList.add('is-lang-switching');
        if (!dataLoadFailed) {
          try {
            await loader.loadManifestoForLanguage(newLang);
          } catch (err) {
            console.error('Gagal menukar fail manifesto:', err);
          }
        }

        // Abaikan keputusan lapuk jika pengguna menukar bahasa semula semasa muatan
        if (requestToken !== languageSwitchToken || newLang !== i18n.getLanguage()) {
          return;
        }

        updateStaticTranslations();
        if (!dataLoadFailed) {
          renderPillars();
          renderLeadershipCandidates();
          renderFacultyCandidates(activeFacultyFilter);

          const showcase = winApi().ASPIRA_SHOWCASE ? winApi().ASPIRA_SHOWCASE.getInstance() : null;
          if (showcase) {
            showcase.refreshLanguage();
          }
        }
        syncMobileMenuAria();

        global.scrollTo({ top: savedScrollY, behavior: 'auto' });
        global.setTimeout(() => {
          if (requestToken === languageSwitchToken) {
            document.body.classList.remove('is-lang-switching');
          }
        }, 200);
      }
    );
  }

  function setupMobileNavigation() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!menuBtn || !drawer) return;

    function closeMenu() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      syncMobileMenuAria();
    }

    menuBtn.addEventListener('click', () => {
      const willOpen = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', willOpen);
      syncMobileMenuAria();
    });

    drawer.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event instanceof KeyboardEvent && event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  function setupScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in global) || global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function showDataErrorState() {
    const main = document.querySelector('main');
    const i18n = winApi().ASPIRA_I18N;
    if (!main || document.getElementById('data-error-banner')) return;

    const banner = document.createElement('section');
    banner.id = 'data-error-banner';
    banner.className = 'data-error-banner';
    banner.setAttribute('role', 'alert');

    const title = document.createElement('h2');
    title.id = 'data-error-title';
    title.textContent = i18n
      ? i18n.ui('errors.dataLoadTitle', 'Data Manifesto Tidak Dapat Dimuatkan')
      : 'Data Manifesto Tidak Dapat Dimuatkan';

    const msg = document.createElement('p');
    msg.id = 'data-error-message';
    msg.textContent = i18n
      ? i18n.ui(
          'errors.dataLoadMessage',
          'Sila buka laman web ini melalui pelayan web statik (seperti GitHub Pages, PREVIEW_LOCAL.bat atau python -m http.server 8000).'
        )
      : 'Sila buka laman web ini melalui pelayan web statik (seperti GitHub Pages, PREVIEW_LOCAL.bat atau python -m http.server 8000).';

    banner.appendChild(title);
    banner.appendChild(msg);
    main.prepend(banner);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const loader = winApi().ASPIRA_LOADER;
    const i18n = winApi().ASPIRA_I18N;
    if (!loader || !i18n) return;

    setupAccordionDelegation();
    setupFacultyTabsDelegation();
    setupMobileNavigation();

    try {
      const initialLang = i18n.getInitialLanguage();
      const { uiData } = await loader.loadInitialData(initialLang);
      i18n.init(uiData);

      updateStaticTranslations();
      renderPillars();
      renderLeadershipCandidates();
      renderFacultyCandidates('ALL');
      setupLanguageSwitcher();

      if (winApi().ASPIRA_SHOWCASE) {
        winApi().ASPIRA_SHOWCASE.init({
          onViewFullManifesto: navigateToCandidateCard
        });
      }

      setupScrollReveal();
    } catch (error) {
      dataLoadFailed = true;
      console.error('Gagal memuatkan data manifesto:', error);
      i18n.init(SHELL_FALLBACK_UI);
      setupLanguageSwitcher();
      showDataErrorState();
      updateStaticTranslations();
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  });
})(window);
