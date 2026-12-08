/* ==========================================
   SpaceInterrioz Standalone Interactions
   ========================================== */
(function () {
  'use strict';

  /* ------------------------------------------
     1. Header Mobile Menu & Scroll Spy
     ------------------------------------------ */
  const headerLogo = document.getElementById('header-logo');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.c-header__nav-link'));
  const mobileLinks = Array.from(document.querySelectorAll('.c-header__mobile-link'));

  if (mobileToggle && mobileMenu) {
    function closeMobileMenu() {
      mobileMenu.classList.remove('is-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }

    mobileToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });

    document.addEventListener('click', function (e) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !mobileToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener(
      'resize',
      function () {
        if (window.innerWidth >= 992 && mobileMenu.classList.contains('is-open')) {
          closeMobileMenu();
        }
      },
      { passive: true }
    );
  }

  function revealHeaderLogo() {
    if (headerLogo) {
      headerLogo.classList.remove('c-header__logo--hidden');
      headerLogo.classList.add('c-header__logo--visible');
    }
  }

  window.addEventListener('space-intro-landed', revealHeaderLogo);
  window.setTimeout(revealHeaderLogo, 6000);

  function updateScrollSpy() {
    const scrollPos = window.scrollY + 200;
    const sectionLinks = navLinks.filter(function (el) {
      const href = el.getAttribute('href') || '';
      return href.startsWith('#') && href.length > 1;
    });

    let matchedHref = '#';
    for (let i = sectionLinks.length - 1; i >= 0; i--) {
      const href = sectionLinks[i].getAttribute('href');
      const target = href ? document.querySelector(href) : null;
      if (target && scrollPos >= target.offsetTop) {
        matchedHref = href;
        break;
      }
    }

    if (window.scrollY < 300) {
      matchedHref = '#';
    }

    navLinks.forEach(function (el) {
      el.classList.toggle('c-header__nav-link--active', el.getAttribute('href') === matchedHref);
    });
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();

  /* ------------------------------------------
     2. Hero 4-Stage Intro Animation
     ------------------------------------------ */
  const LOGO_DIM = { width: 410, height: 117 };
  const SWATCHES = [
    { x: 248, y: 0, width: 49, height: 40 },
    { x: 300, y: 0, width: 13, height: 40 },
    { x: 316, y: 0, width: 4, height: 40 },
    { x: 323, y: 0, width: 38, height: 40 },
    { x: 364, y: 0, width: 16, height: 40 },
    { x: 383, y: 0, width: 16, height: 40 },
    { x: 402, y: 0, width: 8, height: 40 },
  ];

  const TOTAL_DURATION_MS = 4500;
  const BLOCK_BASE_SIZE = 100;
  const MAX_FRAME_DELTA_MS = 80;

  const animStage = document.getElementById('hero-anim-stage');
  const backdrop = document.getElementById('hero-backdrop');
  const wordmark = document.getElementById('hero-wordmark');
  const spaceLine = document.getElementById('hero-wordmark-space');
  const interriozLine = document.getElementById('hero-wordmark-interrioz');
  const taglineLine = document.getElementById('hero-wordmark-tagline');
  const skipBtn = document.getElementById('hero-skip-btn');
  const headingSlot = document.getElementById('hero-heading-slot');
  const heroHeader = document.getElementById('hero-header');
  const heroBanner = document.getElementById('hero-banner');
  const blockEls = SWATCHES.map(function (_, idx) {
    return document.getElementById('hero-swatch-' + (idx + 1));
  });

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * clamp01(t)) - 1) / 2;
  }

  function easeInOutQuad(t) {
    const x = clamp01(t);
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function getStage1Rects(vw, vh) {
    if (vw < 768) {
      return [
        { x: 0.54 * vw, y: 0.28 * vh, w: 0.12 * vw, h: 0.40 * vh },
        { x: 0.16 * vw, y: 0.28 * vh, w: 0.032 * vw, h: 0.40 * vh },
        { x: 0.185 * vw, y: 0, w: 0.028 * vw, h: 0.325 * vh },
        { x: 0.192 * vw, y: 0.28 * vh, w: 0.788 * vw, h: 0.72 * vh },
        { x: 0.52 * vw, y: 0, w: 0.11 * vw, h: 0.28 * vh },
        { x: 0.62 * vw, y: 0.28 * vh, w: 0.10 * vw, h: 0.40 * vh },
        { x: 0.295 * vw, y: 0.28 * vh, w: 0.665 * vw, h: 0.72 * vh },
      ];
    }
    return [
      { x: 0.50 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh },
      { x: 0.348 * vw, y: 0.27 * vh, w: 0.025 * vw, h: 0.41 * vh },
      { x: 0.368 * vw, y: 0, w: 0.020 * vw, h: 0.315 * vh },
      { x: 0.373 * vw, y: 0.27 * vh, w: 0.615 * vw, h: 0.73 * vh },
      { x: 0.634 * vw, y: 0, w: 0.082 * vw, h: 0.27 * vh },
      { x: 0.62 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh },
      { x: 0.453 * vw, y: 0.27 * vh, w: 0.522 * vw, h: 0.73 * vh },
    ];
  }

  function getSwatchTargetRect(index, logo) {
    const s = SWATCHES[index];
    return {
      x: logo.x + s.x * logo.s,
      y: logo.y + s.y * logo.s,
      w: s.width * logo.s,
      h: s.height * logo.s,
    };
  }

  function applyBlockTransform(el, rect, opacity) {
    if (!el) return;
    el.style.transform =
      'translate3d(' +
      rect.x.toFixed(2) +
      'px, ' +
      rect.y.toFixed(2) +
      'px, 0) scale(' +
      (rect.w / BLOCK_BASE_SIZE).toFixed(5) +
      ', ' +
      (rect.h / BLOCK_BASE_SIZE).toFixed(5) +
      ')';
    el.style.opacity = opacity.toFixed(3);
  }

  let metrics = null;
  let elapsedMs = 0;
  let lastFrameTime = null;
  let hasLanded = false;
  let isCompleted = false;
  let rafId = null;

  function measureMetrics() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const headerWrapper = document.querySelector('.c-header__logo-wrapper');
    const headerRect = headerWrapper ? headerWrapper.getBoundingClientRect() : null;
    const headerTarget =
      headerRect && headerRect.width > 0
        ? { x: headerRect.left, y: headerRect.top, s: headerRect.width / LOGO_DIM.width }
        : { x: 32, y: 12, s: 190 / LOGO_DIM.width };

    const slotRect = headingSlot ? headingSlot.getBoundingClientRect() : null;
    const x2 = slotRect ? slotRect.left : headerTarget.x;
    const w2 =
      vw < 768
        ? Math.min((slotRect && slotRect.width) || vw - 32, 340)
        : Math.min(Math.max(vw * 0.34, 340), Math.min((slotRect && slotRect.width) || 460, 460));
    const s2 = w2 / LOGO_DIM.width;
    const h2 = LOGO_DIM.height * s2;
    const headerBottom = headerRect ? headerRect.bottom : 76;
    const centeredSlotY = slotRect
      ? slotRect.top + Math.max(0, (slotRect.height - h2) / 2)
      : Math.min(vh * 0.2, 180);
    const y2 = Math.max(headerBottom + 20, centeredSlotY);

    const bannerHeight = heroBanner ? heroBanner.getBoundingClientRect().height : 420;
    const headerHeight = heroHeader ? heroHeader.getBoundingClientRect().height : 180;

    metrics = {
      bannerStartY: Math.round(bannerHeight * 0.65 + 48),
      headerStartY: Math.round(headerHeight + 28),
      stage1Rects: getStage1Rects(vw, vh),
      stage2: { x: x2, y: y2, s: s2 },
      header: headerTarget,
    };
  }

  function applyWordmark(target, opacity, pSpace, pInterrioz, pTagline) {
    if (wordmark) {
      wordmark.style.opacity = opacity.toFixed(3);
      wordmark.style.transform =
        'translate3d(' +
        target.x.toFixed(2) +
        'px, ' +
        target.y.toFixed(2) +
        'px, 0) scale(' +
        target.s.toFixed(5) +
        ')';
    }
    if (spaceLine) {
      spaceLine.style.opacity = pSpace.toFixed(3);
      spaceLine.style.transform = 'translate3d(' + (-24 * (1 - pSpace)).toFixed(2) + 'px, 0, 0)';
    }
    if (interriozLine) {
      interriozLine.style.opacity = pInterrioz.toFixed(3);
      interriozLine.style.transform =
        'translate3d(' + (-20 * (1 - pInterrioz)).toFixed(2) + 'px, 0, 0)';
    }
    if (taglineLine) {
      taglineLine.style.opacity = pTagline.toFixed(3);
      taglineLine.style.transform = 'translate3d(0, ' + (8 * (1 - pTagline)).toFixed(2) + 'px, 0)';
    }
  }

  function renderAtProgress(progress) {
    if (isCompleted || !metrics) return;

    let overlayOpacity = 1;
    let stageOpacity = 1;

    if (progress < 0.06) {
      for (let i = 0; i < SWATCHES.length; i++) {
        applyBlockTransform(blockEls[i], metrics.stage1Rects[i], i === 0 || i === 5 ? 0 : 1);
      }
      applyWordmark(metrics.stage2, 0, 0, 0, 0);
      if (heroBanner) {
        heroBanner.style.transform = 'translate3d(0, ' + metrics.bannerStartY + 'px, 0)';
        heroBanner.style.opacity = '0';
      }
      if (heroHeader) {
        heroHeader.style.transform = 'translate3d(0, ' + metrics.headerStartY + 'px, 0)';
        heroHeader.style.opacity = '0';
      }
    } else if (progress < 0.46) {
      const raw2 = clamp01((progress - 0.06) / 0.4);
      const tBlocks = easeInOutSine(clamp01(raw2 / 0.7));

      for (let i = 0; i < SWATCHES.length; i++) {
        const sRect = metrics.stage1Rects[i];
        const eRect = getSwatchTargetRect(i, metrics.stage2);
        const cur = {
          x: lerp(sRect.x, eRect.x, tBlocks),
          y: lerp(sRect.y, eRect.y, tBlocks),
          w: lerp(sRect.w, eRect.w, tBlocks),
          h: lerp(sRect.h, eRect.h, tBlocks),
        };
        const blockOp = i === 0 || i === 5 ? easeInOutSine(clamp01(raw2 / 0.38)) : 1;
        applyBlockTransform(blockEls[i], cur, blockOp);
      }

      const pSpace = easeInOutSine(clamp01((raw2 - 0.2) / 0.44));
      const pInterrioz = easeInOutSine(clamp01((raw2 - 0.56) / 0.34));
      const pTagline = easeInOutSine(clamp01((raw2 - 0.68) / 0.3));
      applyWordmark(metrics.stage2, 1, pSpace, pInterrioz, pTagline);

      overlayOpacity = Math.max(0, 1 - easeInOutSine(clamp01(raw2 / 0.52)));
      const bannerP = clamp01((progress - 0.13) / 0.4);
      if (heroBanner) {
        heroBanner.style.transform =
          'translate3d(0, ' + lerp(metrics.bannerStartY, 0, easeInOutSine(bannerP)).toFixed(2) + 'px, 0)';
        heroBanner.style.opacity = easeInOutSine(clamp01(bannerP / 0.32)).toFixed(3);
      }
      if (heroHeader) {
        heroHeader.style.transform = 'translate3d(0, ' + metrics.headerStartY + 'px, 0)';
        heroHeader.style.opacity = '0';
      }
    } else if (progress < 0.56) {
      for (let i = 0; i < SWATCHES.length; i++) {
        applyBlockTransform(blockEls[i], getSwatchTargetRect(i, metrics.stage2), 1);
      }
      applyWordmark(metrics.stage2, 1, 1, 1, 1);
      const bannerP = clamp01((progress - 0.13) / 0.4);
      if (heroBanner) {
        heroBanner.style.transform =
          'translate3d(0, ' + lerp(metrics.bannerStartY, 0, easeInOutSine(bannerP)).toFixed(2) + 'px, 0)';
        heroBanner.style.opacity = '1';
      }
      overlayOpacity = 0;
    } else if (progress < 0.86) {
      const raw4 = clamp01((progress - 0.56) / 0.3);
      const t4 = easeInOutQuad(raw4);
      const activeLogo = {
        x: lerp(metrics.stage2.x, metrics.header.x, t4),
        y: lerp(metrics.stage2.y, metrics.header.y, t4),
        s: lerp(metrics.stage2.s, metrics.header.s, t4),
      };

      for (let i = 0; i < SWATCHES.length; i++) {
        applyBlockTransform(blockEls[i], getSwatchTargetRect(i, activeLogo), 1);
      }
      applyWordmark(activeLogo, 1, 1, 1, 1);
      if (heroBanner) {
        heroBanner.style.transform = 'translate3d(0, 0, 0)';
        heroBanner.style.opacity = '1';
      }

      const textP = clamp01((progress - 0.72) / 0.27);
      if (heroHeader) {
        heroHeader.style.transform =
          'translate3d(0, ' + lerp(metrics.headerStartY, 0, easeInOutSine(textP)).toFixed(2) + 'px, 0)';
        heroHeader.style.opacity = easeInOutSine(clamp01(textP / 0.36)).toFixed(3);
      }
      overlayOpacity = 0;
    } else {
      for (let i = 0; i < SWATCHES.length; i++) {
        applyBlockTransform(blockEls[i], getSwatchTargetRect(i, metrics.header), 1);
      }
      applyWordmark(metrics.header, 1, 1, 1, 1);
      if (heroBanner) {
        heroBanner.style.transform = 'translate3d(0, 0, 0)';
        heroBanner.style.opacity = '1';
      }

      const textP = clamp01((progress - 0.72) / 0.27);
      if (heroHeader) {
        heroHeader.style.transform =
          'translate3d(0, ' + lerp(metrics.headerStartY, 0, easeInOutSine(textP)).toFixed(2) + 'px, 0)';
        heroHeader.style.opacity = easeInOutSine(clamp01(textP / 0.36)).toFixed(3);
      }

      overlayOpacity = 0;
      if (!hasLanded) {
        hasLanded = true;
        window.dispatchEvent(new CustomEvent('space-intro-landed'));
      }
      if (progress > 0.89) {
        stageOpacity = Math.max(0, 1 - (progress - 0.89) / 0.05);
      }
    }

    if (backdrop) backdrop.style.opacity = overlayOpacity.toFixed(3);
    if (animStage) {
      animStage.style.pointerEvents = progress < 0.56 ? 'auto' : 'none';
      animStage.style.opacity = stageOpacity.toFixed(3);
    }
    if (skipBtn) {
      skipBtn.style.display = progress < 0.56 ? 'inline-block' : 'none';
    }
  }

  function completeAnimation() {
    isCompleted = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
    if (!hasLanded) {
      hasLanded = true;
      window.dispatchEvent(new CustomEvent('space-intro-landed'));
    }
    if (animStage) {
      animStage.classList.add('is-hidden');
    }
    if (heroBanner) {
      heroBanner.style.transform = '';
      heroBanner.style.opacity = '';
      heroBanner.classList.add('c-hero__banner--visible');
    }
    if (heroHeader) {
      heroHeader.style.transform = '';
      heroHeader.style.opacity = '';
      heroHeader.classList.add('c-hero__header--visible');
    }
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', completeAnimation);
  }

  if (animStage) {
    measureMetrics();
    renderAtProgress(0);

    window.addEventListener(
      'resize',
      function () {
        if (!isCompleted) measureMetrics();
      },
      { passive: true }
    );

    function tick(timestamp) {
      if (lastFrameTime === null) {
        lastFrameTime = timestamp;
      } else {
        const dt = Math.min(Math.max(timestamp - lastFrameTime, 0), MAX_FRAME_DELTA_MS);
        lastFrameTime = timestamp;
        elapsedMs += dt;
      }

      const progress = Math.min(elapsedMs / TOTAL_DURATION_MS, 1);
      renderAtProgress(progress);

      if (progress < 1 && !isCompleted) {
        rafId = requestAnimationFrame(tick);
      } else if (!isCompleted) {
        completeAnimation();
      }
    }

    requestAnimationFrame(function () {
      measureMetrics();
      rafId = requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------
     3. Stats Section Reveal Observer
     ------------------------------------------ */
  const statsLeft = document.getElementById('stats-left');
  const statsCenter = document.getElementById('stats-center');
  const statsRight = document.getElementById('stats-right');

  if (statsLeft && statsCenter && statsRight) {
    const seen = { left: false, center: false, right: false };
    let introFinished = false;

    function flushStats() {
      if (!introFinished && window.scrollY <= 80) return;
      if (seen.left) statsLeft.classList.add('c-stats-section__left--visible');
      if (seen.center) statsCenter.classList.add('c-stats-section__center--visible');
      if (seen.right) statsRight.classList.add('c-stats-section__right--visible');
    }

    window.addEventListener('space-intro-landed', function () {
      introFinished = true;
      flushStats();
    });

    window.setTimeout(function () {
      introFinished = true;
      flushStats();
    }, 4800);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              if (entry.target === statsLeft) seen.left = true;
              if (entry.target === statsCenter) seen.center = true;
              if (entry.target === statsRight) seen.right = true;
              observer.unobserve(entry.target);
            }
          });
          flushStats();
        },
        { threshold: 0.25, rootMargin: '0px 0px -16% 0px' }
      );
      observer.observe(statsLeft);
      observer.observe(statsCenter);
      observer.observe(statsRight);
    } else {
      seen.left = seen.center = seen.right = true;
      flushStats();
    }
  }

  /* ------------------------------------------
     5. Innovation 3-Card Vertical Slider
     ------------------------------------------ */
  const innovationViewport = document.querySelector('.c-innovation__viewport');
  const innovationSlides = Array.from(document.querySelectorAll('.c-innovation__wrapper'));
  const innovationNextBtn = document.getElementById('innovation-next-btn');

  if (innovationSlides.length > 1 && innovationNextBtn) {
    let currentSlide = 0;
    let isSliding = false;

    innovationNextBtn.addEventListener('click', function () {
      if (isSliding) return;
      isSliding = true;

      const prev = currentSlide;
      const next = (currentSlide + 1) % innovationSlides.length;

      innovationSlides[prev].classList.remove('is-active', 'is-entering');
      innovationSlides[prev].classList.add('is-leaving');
      innovationSlides[prev].setAttribute('aria-hidden', 'true');

      innovationSlides[next].classList.remove('is-leaving');
      innovationSlides[next].classList.add('is-entering');
      innovationSlides[next].setAttribute('aria-hidden', 'false');

      if (innovationViewport) {
        const theme = innovationSlides[next].getAttribute('data-slide-theme');
        if (theme) {
          innovationViewport.setAttribute('data-slide', theme);
        }
      }

      currentSlide = next;

      window.setTimeout(function () {
        innovationSlides[prev].classList.remove('is-leaving');
        innovationSlides[next].classList.remove('is-entering');
        innovationSlides[next].classList.add('is-active');
        isSliding = false;
      }, 600);
    });
  }

  /* ------------------------------------------
     6. WOW Delivery Cards (Sticky Hover Reveal)
     ------------------------------------------ */
  const wowCards = document.querySelectorAll('.c-wow-section__card');

  wowCards.forEach(function (card) {
    function revealCard() {
      card.classList.add('is-revealed');
    }

    card.addEventListener('mouseenter', revealCard, { once: true });
    card.addEventListener('focus', revealCard, { once: true });
  });
})();
