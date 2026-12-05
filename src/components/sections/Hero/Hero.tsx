'use client';

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container/Container';
import { LOGO_DIMENSIONS, LOGO_SWATCHES } from '@/components/ui/SpaceLogoSVG/SpaceLogoSVG';
import './Hero.scss';

interface HeroProps {
  videoSrc?: string;
  onAnimationComplete?: () => void;
}

interface RectBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface LogoTarget {
  x: number;
  y: number;
  s: number;
}

const TOTAL_DURATION_MS = 4500;
const BLOCK_BASE_SIZE = 100;
const MAX_FRAME_DELTA_MS = 80;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Smooth sine ease-in-out (C2 continuous, zero velocity spikes or middle whips).
 */
function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * clamp01(t)) - 1) / 2;
}

/**
 * Balanced CSS ease-in-out curve for gentle, unhurried motion.
 */
function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Computes Stage 1 viewport rectangles matching the oversized "Animation 1" composition:
 * giant color bars spanning top-to-bottom on the right/center, with no text visible yet.
 */
function getStage1BlockRects(vw: number, vh: number): RectBox[] {
  if (vw < 768) {
    return [
      { x: 0.54 * vw, y: 0.28 * vh, w: 0.12 * vw, h: 0.40 * vh }, // 1: Orange-Red (tucked right of SPACE)
      { x: 0.16 * vw, y: 0.28 * vh, w: 0.032 * vw, h: 0.40 * vh }, // 2: Peach left strip
      { x: 0.185 * vw, y: 0, w: 0.028 * vw, h: 0.325 * vh }, // 3: Thin Navy top pillar
      { x: 0.192 * vw, y: 0.28 * vh, w: 0.788 * vw, h: 0.72 * vh }, // 4: Lime Green backdrop panel
      { x: 0.52 * vw, y: 0, w: 0.11 * vw, h: 0.28 * vh }, // 5: Wide Navy top pillar
      { x: 0.62 * vw, y: 0.28 * vh, w: 0.10 * vw, h: 0.40 * vh }, // 6: Salmon (hidden initially)
      { x: 0.295 * vw, y: 0.28 * vh, w: 0.665 * vw, h: 0.72 * vh }, // 7: Giant Magenta foreground square
    ];
  }

  return [
    { x: 0.50 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh }, // 1: Orange-Red (hidden initially)
    { x: 0.348 * vw, y: 0.27 * vh, w: 0.025 * vw, h: 0.41 * vh }, // 2: Peach left strip
    { x: 0.368 * vw, y: 0, w: 0.020 * vw, h: 0.315 * vh }, // 3: Thin Navy top pillar
    { x: 0.373 * vw, y: 0.27 * vh, w: 0.615 * vw, h: 0.73 * vh }, // 4: Lime Green backdrop panel
    { x: 0.634 * vw, y: 0, w: 0.082 * vw, h: 0.27 * vh }, // 5: Wide Navy top pillar
    { x: 0.62 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh }, // 6: Salmon (hidden initially)
    { x: 0.453 * vw, y: 0.27 * vh, w: 0.522 * vw, h: 0.73 * vh }, // 7: Giant Magenta foreground square
  ];
}

function getSwatchTargetRect(index: number, logo: LogoTarget): RectBox {
  const swatch = LOGO_SWATCHES[index];
  return {
    x: logo.x + swatch.x * logo.s,
    y: logo.y + swatch.y * logo.s,
    w: swatch.width * logo.s,
    h: swatch.height * logo.s,
  };
}

function applyBlockGpuTransform(el: HTMLDivElement | null, rect: RectBox, opacity: number): void {
  if (!el) return;
  el.style.transform = `translate3d(${rect.x.toFixed(2)}px, ${rect.y.toFixed(2)}px, 0) scale(${(rect.w / BLOCK_BASE_SIZE).toFixed(5)}, ${(rect.h / BLOCK_BASE_SIZE).toFixed(5)})`;
  el.style.opacity = opacity.toFixed(3);
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const Hero: React.FC<HeroProps> = ({ onAnimationComplete }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSkip, setShowSkip] = useState(true);

  const headingSlotRef = useRef<HTMLDivElement>(null);
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const spaceLineRef = useRef<HTMLDivElement>(null);
  const interriozLineRef = useRef<HTMLDivElement>(null);
  const taglineLineRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cachedMetricsRef = useRef<{
    vw: number;
    vh: number;
    bannerStartY: number;
    headerStartY: number;
    stage1Rects: RectBox[];
    stage2: LogoTarget;
    header: LogoTarget;
  } | null>(null);

  const animFrameId = useRef<number | null>(null);
  const elapsedMsRef = useRef(0);
  const lastFrameTimeRef = useRef<number | null>(null);
  const hasLandedRef = useRef(false);
  const isCompletedRef = useRef(false);
  const skipVisibleRef = useRef(true);

  const measureLayoutMetrics = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const headerLogoWrapper = document.querySelector('.c-header__logo-wrapper');
    const headerRect = headerLogoWrapper?.getBoundingClientRect();
    const headerTarget: LogoTarget =
      headerRect && headerRect.width > 0
        ? {
            x: headerRect.left,
            y: headerRect.top,
            s: headerRect.width / LOGO_DIMENSIONS.width,
          }
        : {
            x: 32,
            y: 12,
            s: 190 / LOGO_DIMENSIONS.width,
          };

    const slotRect = headingSlotRef.current?.getBoundingClientRect();
    const x2 = slotRect ? slotRect.left : headerTarget.x;
    const w2 =
      vw < 768
        ? Math.min(slotRect?.width || vw - 32, 340)
        : Math.min(Math.max(vw * 0.34, 340), Math.min(slotRect?.width || 460, 460));
    const s2 = w2 / LOGO_DIMENSIONS.width;
    const h2 = LOGO_DIMENSIONS.height * s2;
    const headerBottom = headerRect ? headerRect.bottom : 76;
    const centeredSlotY = slotRect
      ? slotRect.top + Math.max(0, (slotRect.height - h2) / 2)
      : Math.min(vh * 0.2, 180);
    const y2 = Math.max(headerBottom + 20, centeredSlotY);

    const bannerHeight = bannerRef.current?.getBoundingClientRect().height || 420;
    const headerHeight = heroHeaderRef.current?.getBoundingClientRect().height || 180;

    cachedMetricsRef.current = {
      vw,
      vh,
      bannerStartY: Math.round(bannerHeight * 0.65 + 48),
      headerStartY: Math.round(headerHeight + 28),
      stage1Rects: getStage1BlockRects(vw, vh),
      stage2: {
        x: x2,
        y: y2,
        s: s2,
      },
      header: headerTarget,
    };
  }, []);

  const renderAtProgress = useCallback((progress: number) => {
    if (typeof window === 'undefined' || isCompletedRef.current || !cachedMetricsRef.current) {
      return;
    }

    const { bannerStartY, headerStartY, stage1Rects, stage2, header } = cachedMetricsRef.current;

    const applyWordmarkState = (
      target: LogoTarget,
      containerOpacity: number,
      pSpace = 1,
      pInterrioz = 1,
      pTagline = 1
    ) => {
      if (wordmarkRef.current) {
        wordmarkRef.current.style.opacity = containerOpacity.toFixed(3);
        wordmarkRef.current.style.transform = `translate3d(${target.x.toFixed(2)}px, ${target.y.toFixed(2)}px, 0) scale(${target.s.toFixed(5)})`;
      }
      if (spaceLineRef.current) {
        spaceLineRef.current.style.opacity = pSpace.toFixed(3);
        spaceLineRef.current.style.transform = `translate3d(${(-24 * (1 - pSpace)).toFixed(2)}px, 0, 0)`;
      }
      if (interriozLineRef.current) {
        interriozLineRef.current.style.opacity = pInterrioz.toFixed(3);
        interriozLineRef.current.style.transform = `translate3d(${(-20 * (1 - pInterrioz)).toFixed(2)}px, 0, 0)`;
      }
      if (taglineLineRef.current) {
        taglineLineRef.current.style.opacity = pTagline.toFixed(3);
        taglineLineRef.current.style.transform = `translate3d(0, ${(8 * (1 - pTagline)).toFixed(2)}px, 0)`;
      }
    };

    const applyBannerState = (offsetY: number, opacity: number) => {
      if (!bannerRef.current) return;
      bannerRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      bannerRef.current.style.opacity = opacity.toFixed(3);
    };

    const applyHeroTextState = (offsetY: number, opacity: number) => {
      if (!heroHeaderRef.current) return;
      heroHeaderRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      heroHeaderRef.current.style.opacity = opacity.toFixed(3);
    };

    const applyFullHeroTextFromBottom = () => {
      const textP = clamp01((progress - 0.72) / (0.99 - 0.72));
      const tTextY = easeInOutSine(textP);
      const textOpacity = easeInOutSine(clamp01(textP / 0.36));
      applyHeroTextState(lerp(headerStartY, 0, tTextY), textOpacity);
    };

    let overlayOpacity = 1;
    let stageOpacity = 1;

    if (progress < 0.06) {
      // STAGE 1 (Animation 1): Fullscreen white canvas with only the giant color blocks
      for (let i = 0; i < LOGO_SWATCHES.length; i++) {
        const isHiddenInitially = i === 0 || i === 5;
        applyBlockGpuTransform(blockRefs.current[i], stage1Rects[i], isHiddenInitially ? 0 : 1);
      }
      applyWordmarkState(stage2, 0, 0, 0, 0);
      applyBannerState(bannerStartY, 0);
      applyHeroTextState(headerStartY, 0);
    } else if (progress < 0.46) {
      // STAGE 2 (Animation 2): Smooth sine-eased block contraction + text reveal + bottom-up banner glide
      const raw2 = clamp01((progress - 0.06) / (0.46 - 0.06));
      const tBlocks = easeInOutSine(clamp01(raw2 / 0.70));

      for (let i = 0; i < LOGO_SWATCHES.length; i++) {
        const startRect = stage1Rects[i];
        const endRect = getSwatchTargetRect(i, stage2);
        const currentRect: RectBox = {
          x: lerp(startRect.x, endRect.x, tBlocks),
          y: lerp(startRect.y, endRect.y, tBlocks),
          w: lerp(startRect.w, endRect.w, tBlocks),
          h: lerp(startRect.h, endRect.h, tBlocks),
        };
        const blockOpacity = i === 0 || i === 5 ? easeInOutSine(clamp01(raw2 / 0.38)) : 1;
        applyBlockGpuTransform(blockRefs.current[i], currentRect, blockOpacity);
      }

      const pSpace = easeInOutSine(clamp01((raw2 - 0.20) / 0.44));
      const pInterrioz = easeInOutSine(clamp01((raw2 - 0.56) / 0.34));
      const pTagline = easeInOutSine(clamp01((raw2 - 0.68) / 0.30));
      applyWordmarkState(stage2, 1, pSpace, pInterrioz, pTagline);

      overlayOpacity = Math.max(0, 1 - easeInOutSine(clamp01(raw2 / 0.52)));
      const bannerP = clamp01((progress - 0.13) / (0.53 - 0.13));
      const tBannerY = easeInOutSine(bannerP);
      const bannerOpacity = easeInOutSine(clamp01(bannerP / 0.32));
      applyBannerState(lerp(bannerStartY, 0, tBannerY), bannerOpacity);
      applyHeroTextState(headerStartY, 0);
    } else if (progress < 0.56) {
      // STAGE 3: Settle banner softly and rest formed logo above hero image
      for (let i = 0; i < LOGO_SWATCHES.length; i++) {
        applyBlockGpuTransform(blockRefs.current[i], getSwatchTargetRect(i, stage2), 1);
      }
      applyWordmarkState(stage2, 1);

      const bannerP = clamp01((progress - 0.13) / (0.53 - 0.13));
      const tBannerY = easeInOutSine(bannerP);
      applyBannerState(lerp(bannerStartY, 0, tBannerY), 1);
      applyHeroTextState(headerStartY, 0);
      overlayOpacity = 0;
    } else if (progress < 0.86) {
      // STAGE 4: Logo glides smoothly up to top navbar; full Hero text glides up from bottom
      const raw4 = clamp01((progress - 0.56) / (0.86 - 0.56));
      const t4 = easeInOutQuad(raw4);

      const activeLogo: LogoTarget = {
        x: lerp(stage2.x, header.x, t4),
        y: lerp(stage2.y, header.y, t4),
        s: lerp(stage2.s, header.s, t4),
      };

      for (let i = 0; i < LOGO_SWATCHES.length; i++) {
        applyBlockGpuTransform(blockRefs.current[i], getSwatchTargetRect(i, activeLogo), 1);
      }
      applyWordmarkState(activeLogo, 1);
      applyBannerState(0, 1);
      overlayOpacity = 0;
      applyFullHeroTextFromBottom();
    } else {
      // STAGE 5: Header logo docked while full Hero text finishes rising smoothly from bottom
      for (let i = 0; i < LOGO_SWATCHES.length; i++) {
        applyBlockGpuTransform(blockRefs.current[i], getSwatchTargetRect(i, header), 1);
      }
      applyWordmarkState(header, 1);
      applyBannerState(0, 1);
      applyFullHeroTextFromBottom();

      overlayOpacity = 0;

      if (!hasLandedRef.current) {
        hasLandedRef.current = true;
        window.dispatchEvent(new CustomEvent('space-intro-landed'));
      }

      if (progress > 0.89) {
        stageOpacity = Math.max(0, 1 - (progress - 0.89) / 0.05);
      }
    }

    if (backdropRef.current) {
      backdropRef.current.style.opacity = overlayOpacity.toFixed(3);
    }
    if (stageRef.current) {
      stageRef.current.style.pointerEvents = progress < 0.56 ? 'auto' : 'none';
      stageRef.current.style.opacity = stageOpacity.toFixed(3);
    }

    const shouldShowSkip = progress < 0.56;
    if (shouldShowSkip !== skipVisibleRef.current) {
      skipVisibleRef.current = shouldShowSkip;
      setShowSkip(shouldShowSkip);
    }
  }, []);

  // Lock base geometry & sync Frame 0 on GPU layers synchronously before first paint
  useIsomorphicLayoutEffect(() => {
    for (let i = 0; i < LOGO_SWATCHES.length; i++) {
      const el = blockRefs.current[i];
      if (el) {
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.width = `${BLOCK_BASE_SIZE}px`;
        el.style.height = `${BLOCK_BASE_SIZE}px`;
      }
    }
    measureLayoutMetrics();
    renderAtProgress(0);
  }, [measureLayoutMetrics, renderAtProgress]);

  const completeAnimation = useCallback(() => {
    isCompletedRef.current = true;
    if (!hasLandedRef.current) {
      hasLandedRef.current = true;
      window.dispatchEvent(new CustomEvent('space-intro-landed'));
    }
    if (bannerRef.current) {
      bannerRef.current.style.transform = '';
      bannerRef.current.style.opacity = '';
    }
    if (heroHeaderRef.current) {
      heroHeaderRef.current.style.transform = '';
      heroHeaderRef.current.style.opacity = '';
    }
    setIsCompleted(true);
    if (onAnimationComplete) {
      onAnimationComplete();
    }
  }, [onAnimationComplete]);

  useEffect(() => {
    const handleResize = () => {
      if (!isCompletedRef.current) {
        measureLayoutMetrics();
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Wait one rAF so initial hydration/paint completes cleanly before advancing clock
    let outerFrameId: number | null = null;

    const tick = (timestamp: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = timestamp;
      } else {
        const dt = Math.min(Math.max(timestamp - lastFrameTimeRef.current, 0), MAX_FRAME_DELTA_MS);
        lastFrameTimeRef.current = timestamp;
        elapsedMsRef.current += dt;
      }

      const progress = Math.min(elapsedMsRef.current / TOTAL_DURATION_MS, 1);
      renderAtProgress(progress);

      if (progress < 1 && !isCompletedRef.current) {
        animFrameId.current = requestAnimationFrame(tick);
      } else if (!isCompletedRef.current) {
        completeAnimation();
      }
    };

    outerFrameId = requestAnimationFrame(() => {
      measureLayoutMetrics();
      animFrameId.current = requestAnimationFrame(tick);
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (outerFrameId !== null) {
        cancelAnimationFrame(outerFrameId);
      }
      if (animFrameId.current !== null) {
        cancelAnimationFrame(animFrameId.current);
      }
      if (!isCompletedRef.current) {
        lastFrameTimeRef.current = null;
        elapsedMsRef.current = 0;
      }
    };
  }, [measureLayoutMetrics, renderAtProgress, completeAnimation]);

  const handleSkip = () => {
    completeAnimation();
  };

  return (
    <section className="c-hero">
      {/* 4-Stage Logo & Hero Intro Overlay */}
      {!isCompleted && (
        <div ref={stageRef} className="c-hero__anim-stage">
          {/* GPU-composited white backdrop layer */}
          <div ref={backdropRef} className="c-hero__backdrop" aria-hidden="true" />

          {/* GPU-composited wordmark layers (hidden in Stage 1, reveal on left in Stage 2) */}
          <div
            ref={wordmarkRef}
            className="c-hero__wordmark-box"
            style={{ opacity: 0 }}
            aria-hidden="true"
          >
            {[
              { key: 'space', ref: spaceLineRef },
              { key: 'interrioz', ref: interriozLineRef },
              { key: 'tagline', ref: taglineLineRef },
            ].map((line) => (
              <div
                key={line.key}
                ref={line.ref}
                className={`c-hero__wordmark-line c-hero__wordmark-line--${line.key}`}
              >
                <Image
                  src="/Layer_x0020_1.png"
                  alt=""
                  width={LOGO_DIMENSIONS.width}
                  height={LOGO_DIMENSIONS.height}
                  priority
                  unoptimized
                  className="c-hero__wordmark-img"
                />
              </div>
            ))}
          </div>

          {/* 7 GPU-composited Color Swatch Blocks */}
          {LOGO_SWATCHES.map((swatch, index) => (
            <div
              key={swatch.id}
              ref={(el) => {
                blockRefs.current[index] = el;
              }}
              className={`c-hero__swatch-block c-hero__swatch-block--${swatch.id}`}
              style={{ backgroundColor: swatch.color }}
              aria-hidden="true"
            />
          ))}

          {showSkip && (
            <button
              className="c-hero__skip-btn"
              onClick={handleSkip}
              aria-label="Skip animation"
            >
              Skip &rarr;
            </button>
          )}
        </div>
      )}

      <Container>
        {/* Heading Slot: Full text block rises smoothly from bottom once logo clears */}
        <div ref={headingSlotRef} className="c-hero__heading-slot">
          <div
            ref={heroHeaderRef}
            className={`c-hero__header ${isCompleted ? 'c-hero__header--visible' : ''}`}
          >
            <h1 className="c-hero__title">
              Transforming imaginations,
              <br />
              and Creating Spaces
            </h1>
            <p className="c-hero__subtitle">Design &amp; Build</p>
          </div>
        </div>

        {/* Panoramic Workspace Image Banner (rises from bottom during Stage 2) */}
        <div
          ref={bannerRef}
          className={`c-hero__banner ${isCompleted ? 'c-hero__banner--visible' : ''}`}
        >
          <div className="c-hero__image-wrapper">
            <Image
              src="/d344006b126e37995a63dc6a99bb612fa16eba96.jpg"
              alt="SpaceInterrioz modern workspace interior architecture"
              width={1400}
              height={450}
              priority
              className="c-hero__image"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
