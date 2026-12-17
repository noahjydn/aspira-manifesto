/**
 * ASPIRA — Showcase Beranimasi Barisan Calon (V1.4 Fail Bahasa Berasingan)
 * Menggunakan satu enjin karusel yang sama untuk manifesto-ms.json & manifesto-en.json,
 * mengekalkan calon semasa berdasarkan `candidate.id` dan status Main/Jeda.
 */

(function (global) {
  'use strict';

  /** @type {any} */
  let instanceApi = null;

  /** @param {{ onViewFullManifesto?: (candidateId: string) => void }} [options] */
  function initCandidateShowcase(options) {
    const win = /** @type {Record<string, any>} */ (global);
    const loader = win.ASPIRA_LOADER;
    const i18n = win.ASPIRA_I18N;
    if (!loader || !i18n) return null;

    /** @returns {any[]} */
    function getCandidates() {
      const data = loader.getManifestoData();
      return data && Array.isArray(data.candidates) ? data.candidates : [];
    }

    const initialCandidates = getCandidates();
    const root = document.getElementById('candidate-showcase-root');
    if (!root || initialCandidates.length === 0) return null;

    const els = {
      shell: /** @type {HTMLElement | null} */ (root.querySelector('.showcase-shell')),
      stage: /** @type {HTMLElement | null} */ (root.querySelector('.showcase-stage')),
      groupBadge: root.querySelector('#showcase-group-badge'),
      counter: root.querySelector('#showcase-counter'),
      portraitStage: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-portrait-stage')),
      portraitBadge: root.querySelector('#showcase-portrait-stage .portrait-placeholder-badge'),
      rolePill: root.querySelector('#showcase-role-pill'),
      name: root.querySelector('#showcase-name'),
      brandingBox: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-branding')),
      brandingTitle: root.querySelector('#showcase-branding-title'),
      brandingSlogan: root.querySelector('#showcase-branding-slogan'),
      brandingLink: root.querySelector('#showcase-branding-link'),
      brandingLinkLabel: root.querySelector('#showcase-branding-link-label'),
      manifestoList: root.querySelector('#showcase-manifesto-list'),
      fullBtn: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-full-btn')),
      fullBtnText: root.querySelector('#showcase-full-btn-text'),
      prevBtn: root.querySelector('#showcase-prev-btn'),
      prevBtnText: root.querySelector('#showcase-prev-btn-text'),
      nextBtn: root.querySelector('#showcase-next-btn'),
      nextBtnText: root.querySelector('#showcase-next-btn-text'),
      playPauseBtn: root.querySelector('#showcase-playpause-btn'),
      playPauseLabel: root.querySelector('#showcase-playpause-label'),
      playIcon: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-play-icon')),
      pauseIcon: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-pause-icon')),
      dotsContainer: root.querySelector('#showcase-dots'),
      progressFill: /** @type {HTMLElement | null} */ (root.querySelector('#showcase-progress-fill'))
    };

    const reducedMotionQuery = global.matchMedia('(prefers-reduced-motion: reduce)');
    let currentIndex = 0;
    let currentCandidateId = String(initialCandidates[0].id || '');
    /** @type {string | null} */
    let lastGroupKey = null;
    /** @type {string | null} */
    let lastRenderedPortraitId = null;
    let isPlaying = !reducedMotionQuery.matches;
    let isUserHovering = false;
    let isUserFocused = false;
    let dotsDelegated = false;
    /** @type {number | null} */
    let timerId = null;
    /** @type {number | null} */
    let exitTimerId = null;
    let progressStart = 0;
    /** @type {number | null} */
    let rafId = null;

    /** @param {any} candidate */
    function getGroupKey(candidate) {
      return candidate.category === 'leadership' ? 'LEADERSHIP' : candidate.faculty || 'LEADERSHIP';
    }

    /** @param {any} candidate */
    function getSlideDuration(candidate) {
      const totalChars = candidate.manifesto.reduce(
        /** @param {number} acc @param {any} item */
        (acc, item) => acc + (item.title || '').length + (item.description || '').length,
        0
      );
      if (totalChars > 650 || candidate.manifesto.length > 3) return 14500;
      if (totalChars > 460) return 12500;
      return 10500;
    }

    function clearTimers() {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function updateControlLabels() {
      if (els.shell) {
        els.shell.setAttribute('aria-label', i18n.ui('carousel.regionLabel', 'Showcase Barisan Calon ASPIRA'));
      }
      if (els.prevBtn) {
        els.prevBtn.setAttribute('aria-label', i18n.ui('carousel.previous', 'Calon Sebelumnya'));
      }
      if (els.prevBtnText) {
        els.prevBtnText.textContent = i18n.ui('carousel.previousShort', 'Sebelum');
      }
      if (els.nextBtn) {
        els.nextBtn.setAttribute('aria-label', i18n.ui('carousel.next', 'Calon Seterusnya'));
      }
      if (els.nextBtnText) {
        els.nextBtnText.textContent = i18n.ui('carousel.nextShort', 'Seterusnya');
      }
      if (els.fullBtnText) {
        els.fullBtnText.textContent = i18n.ui('buttons.viewFullManifesto', 'Lihat Manifesto Penuh');
      }
      if (els.dotsContainer) {
        els.dotsContainer.setAttribute('aria-label', i18n.ui('carousel.dotsLabel', 'Penunjuk slaid calon'));
      }
      if (els.portraitBadge) {
        els.portraitBadge.textContent = i18n.ui('placeholders.candidatePhoto', 'Foto Calon');
      }
    }

    function updatePlayPauseUI() {
      if (!els.playPauseBtn) return;
      els.playPauseBtn.setAttribute('aria-pressed', String(isPlaying));
      els.playPauseBtn.setAttribute(
        'aria-label',
        isPlaying
          ? i18n.ui('carousel.pauseAria', 'Jeda tayangan automatik calon')
          : i18n.ui('carousel.playAria', 'Mainkan tayangan automatik calon')
      );
      if (els.playPauseLabel) {
        els.playPauseLabel.textContent = isPlaying
          ? i18n.ui('carousel.pause', 'Jeda')
          : i18n.ui('carousel.play', 'Main');
      }
      if (els.playIcon && els.pauseIcon) {
        els.playIcon.hidden = isPlaying;
        els.pauseIcon.hidden = !isPlaying;
      }
    }

    /** @param {any[]} candidates */
    function updateDots(candidates) {
      if (!els.dotsContainer) return;
      const prefix = i18n.ui('carousel.slideLabelPrefix', 'Calon');
      const dots = els.dotsContainer.querySelectorAll('.showcase-dot');
      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        const c = candidates[idx];
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
        if (c) {
          dot.setAttribute('aria-label', `${prefix} ${String(idx + 1).padStart(2, '0')}: ${c.name}`);
        }
      });
    }

    function buildDots() {
      if (!els.dotsContainer) return;
      const dotsContainer = els.dotsContainer;
      const candidates = getCandidates();
      dotsContainer.innerHTML = '';
      const prefix = i18n.ui('carousel.slideLabelPrefix', 'Calon');

      candidates.forEach((c, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `showcase-dot ${idx === currentIndex ? 'is-active' : ''}`;
        btn.dataset.slideIndex = String(idx);
        btn.setAttribute('aria-label', `${prefix} ${String(idx + 1).padStart(2, '0')}: ${c.name}`);
        btn.setAttribute('aria-current', idx === currentIndex ? 'true' : 'false');
        dotsContainer.appendChild(btn);
      });

      if (!dotsDelegated) {
        dotsDelegated = true;
        dotsContainer.addEventListener('click', (event) => {
          if (!(event.target instanceof Element)) return;
          const btn = event.target.closest('.showcase-dot');
          if (!(btn instanceof HTMLElement)) return;
          const idx = Number(btn.dataset.slideIndex);
          if (!Number.isNaN(idx)) {
        goToSlide(idx);
          }
        });
      }
    }

    /** @param {number} duration */
    function animateProgress(duration) {
      if (!els.progressFill) return;
      const progressFill = els.progressFill;
      progressStart = performance.now();

      /** @param {number} now */
      function tick(now) {
        if (!isPlaying || isUserHovering || isUserFocused || document.hidden) {
          return;
        }
        const elapsed = now - progressStart;
        const ratio = Math.min(1, elapsed / duration);
        progressFill.style.width = `${(ratio * 100).toFixed(2)}%`;
        if (ratio < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }

      progressFill.style.width = '0%';
      rafId = requestAnimationFrame(tick);
    }

    function scheduleNextSlide() {
      clearTimers();
      if (exitTimerId !== null || !isPlaying || isUserHovering || isUserFocused || document.hidden || reducedMotionQuery.matches) {
        return;
      }
      const candidates = getCandidates();
      const candidate = candidates[currentIndex];
      if (!candidate) return;
      const duration = getSlideDuration(candidate);
      animateProgress(duration);
      timerId = global.setTimeout(() => {
        goToSlide(currentIndex + 1);
      }, duration);
    }

    /**
     * @param {number} index
     * @param {boolean} animate
     * @param {boolean} forcePortraitRefresh
     */
    function renderSlide(index, animate, forcePortraitRefresh) {
      const candidates = getCandidates();
      const candidate = candidates[index];
      if (!candidate) return;

      currentCandidateId = String(candidate.id || '');

      if (els.stage) {
        els.stage.classList.remove('is-transitioning');
        if (animate && !reducedMotionQuery.matches) {
          void els.stage.offsetWidth;
          els.stage.classList.add('is-transitioning');
        }
      }

      const groupKey = getGroupKey(candidate);
      const groupChanged = lastGroupKey !== null && lastGroupKey !== groupKey;
      lastGroupKey = groupKey;

      if (els.groupBadge instanceof HTMLElement) {
        const groupLabel = i18n.ui(`groups.${groupKey}`, groupKey);
        const facultyName = loader.getManifestoData()?.faculties?.find((faculty) => faculty.code === groupKey)?.name;
        els.groupBadge.textContent = facultyName && facultyName !== groupKey
          ? `${groupLabel} • ${facultyName}`
          : groupLabel;
        if (groupChanged && animate && !reducedMotionQuery.matches) {
          els.groupBadge.classList.remove('is-group-changed');
          void els.groupBadge.offsetWidth;
          els.groupBadge.classList.add('is-group-changed');
        }
      }

      if (els.counter) {
        const currentStr = String(index + 1).padStart(2, '0');
        const totalStr = String(candidates.length).padStart(2, '0');
        els.counter.textContent = `${currentStr} / ${totalStr}`;
      }

      if (els.rolePill) {
        els.rolePill.textContent =
          candidate.faculty ? `${candidate.faculty} • ${candidate.role}` : candidate.role;
      }

      if (els.name) {
        els.name.textContent = candidate.name;
      }

      if (els.brandingBox && els.brandingTitle && els.brandingSlogan) {
        if (candidate.branding && candidate.branding.name) {
          els.brandingBox.hidden = false;
          els.brandingTitle.textContent = candidate.branding.name;
          els.brandingSlogan.textContent = candidate.branding.slogan || '';
        } else {
          els.brandingBox.hidden = true;
        }
      }

      if (els.brandingLink instanceof HTMLAnchorElement && els.brandingLinkLabel) {
        const externalUrl = candidate.branding?.name ? loader.getExternalManifestoUrl(candidate) : '';
        els.brandingLink.hidden = !externalUrl;
        if (externalUrl) {
          const action = i18n.ui('buttons.exploreExternalManifesto', 'Terokai Manifesto Lengkap');
          const opensInNewTab = i18n.ui('buttons.opensInNewTab', 'dibuka dalam tab baharu');
          els.brandingLink.href = externalUrl;
          els.brandingLinkLabel.textContent = action;
          els.brandingLink.setAttribute('aria-label', `${action} — ${candidate.branding.name} (${opensInNewTab})`);
        } else {
          els.brandingLink.removeAttribute('href');
          els.brandingLink.removeAttribute('aria-label');
        }
      }

      if (els.manifestoList) {
        els.manifestoList.innerHTML = '';
        const previewPoints = candidate.manifesto.slice(0, 3);
        previewPoints.forEach(
          /** @param {any} item @param {number} idx */
          (item, idx) => {
            if (!els.manifestoList) return;
            const li = document.createElement('li');
            li.className = 'showcase-manifesto-item';

            const numSpan = document.createElement('span');
            numSpan.className = 'showcase-item-num';
            numSpan.setAttribute('aria-hidden', 'true');
            numSpan.textContent = String(idx + 1);

            const textWrap = document.createElement('div');
            const titleSpan = document.createElement('span');
            titleSpan.className = 'showcase-item-title';
            titleSpan.textContent = item.title;

            const descP = document.createElement('p');
            descP.className = 'showcase-item-desc';
            descP.textContent = item.description;

            textWrap.appendChild(titleSpan);
            textWrap.appendChild(descP);
            li.appendChild(numSpan);
            li.appendChild(textWrap);
            els.manifestoList.appendChild(li);
          }
        );
      }

      if (els.fullBtn) {
        els.fullBtn.dataset.candidateId = currentCandidateId;
      }

      if (els.portraitStage && (forcePortraitRefresh || lastRenderedPortraitId !== currentCandidateId)) {
        lastRenderedPortraitId = currentCandidateId;
        loader.hydrateCandidatePortrait(els.portraitStage, candidate);
      } else if (els.portraitStage) {
        const imgEl = els.portraitStage.querySelector('.portrait-img');
        if (imgEl instanceof HTMLImageElement && !imgEl.hidden) {
          imgEl.alt = `${i18n.ui('placeholders.portraitAltPrefix', 'Potret rasmi')} ${candidate.name} — ${candidate.role}`;
        }
      }

      updateDots(candidates);
    }

    function clearSlideExit() {
      if (exitTimerId !== null) {
        clearTimeout(exitTimerId);
        exitTimerId = null;
      }
      els.stage?.classList.remove('is-exiting');
    }

    function finishSlideChange() {
      clearSlideExit();
      renderSlide(currentIndex, true, true);
      if (!isPlaying && els.progressFill) els.progressFill.style.width = '0%';
      scheduleNextSlide();
    }

    /** @param {number} index */
    function goToSlide(index) {
      const candidates = getCandidates();
      if (!candidates.length) return;
      currentIndex = (index + candidates.length) % candidates.length;
      if (candidates[currentIndex].id === currentCandidateId) {
        clearSlideExit();
        scheduleNextSlide();
        return;
      }
      if (!els.stage || reducedMotionQuery.matches) {
        finishSlideChange();
        return;
      }
      if (exitTimerId === null) {
        clearTimers();
        els.stage.classList.add('is-exiting');
        exitTimerId = global.setTimeout(finishSlideChange, 140);
      }
    }

    function refreshLanguage() {
      const wasExiting = exitTimerId !== null;
      clearSlideExit();
      const candidates = getCandidates();
      const matchedIdx = candidates.findIndex((c) => c.id === currentCandidateId);
      if (matchedIdx !== -1) {
        currentIndex = matchedIdx;
      }
      if (els.dotsContainer && els.dotsContainer.children.length !== candidates.length) {
        buildDots();
      }
      updateControlLabels();
      updatePlayPauseUI();
      renderSlide(currentIndex, false, false);
      if (wasExiting) scheduleNextSlide();
    }

    if (els.prevBtn) {
      els.prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    }

    if (els.nextBtn) {
      els.nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    }

    if (els.playPauseBtn) {
      els.playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        updatePlayPauseUI();
        if (isPlaying) {
          scheduleNextSlide();
        } else {
          clearTimers();
          if (els.progressFill) els.progressFill.style.width = '0%';
        }
      });
    }

    if (els.fullBtn) {
      const fullBtn = els.fullBtn;
      fullBtn.addEventListener('click', () => {
        const candidateId = fullBtn.dataset.candidateId;
        if (options && typeof options.onViewFullManifesto === 'function' && candidateId) {
          options.onViewFullManifesto(candidateId);
        }
      });
    }

    if (els.shell) {
      const shell = els.shell;
      shell.addEventListener('keydown', (event) => {
        if (!(event instanceof KeyboardEvent)) return;
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goToSlide(currentIndex - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          goToSlide(currentIndex + 1);
        }
      });

      shell.addEventListener('mouseenter', () => {
        isUserHovering = true;
        clearTimers();
      });

      shell.addEventListener('mouseleave', () => {
        isUserHovering = false;
        if (isPlaying) scheduleNextSlide();
      });

      shell.addEventListener('focusin', () => {
        isUserFocused = true;
        clearTimers();
      });

      shell.addEventListener('focusout', (event) => {
        const nextTarget = event instanceof FocusEvent && event.relatedTarget instanceof Node
          ? event.relatedTarget
          : null;
        if (!nextTarget || !shell.contains(nextTarget)) {
          isUserFocused = false;
          if (isPlaying) scheduleNextSlide();
        }
      });

      let touchStartX = 0;
      let touchStartY = 0;

      shell.addEventListener(
        'touchstart',
        (event) => {
          if (!(event instanceof TouchEvent) || event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      shell.addEventListener(
        'touchend',
        (event) => {
          if (!(event instanceof TouchEvent) || event.changedTouches.length !== 1) return;
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimers();
      } else if (isPlaying && !isUserHovering && !isUserFocused) {
        scheduleNextSlide();
      }
    });

    reducedMotionQuery.addEventListener('change', (event) => {
      if (event.matches) {
        isPlaying = false;
        clearTimers();
        if (exitTimerId !== null) finishSlideChange();
        updatePlayPauseUI();
      }
    });

    buildDots();
    updateControlLabels();
    updatePlayPauseUI();
    renderSlide(0, false, true);
    if (isPlaying) {
      scheduleNextSlide();
    }

    instanceApi = {
      refreshLanguage,
      getCurrentIndex: () => currentIndex,
      getCurrentCandidateId: () => currentCandidateId,
      isPlaying: () => isPlaying
    };
    return instanceApi;
  }

  /** @type {Record<string, any>} */ (global).ASPIRA_SHOWCASE = {
    init: initCandidateShowcase,
    getInstance: () => instanceApi
  };
})(window);
