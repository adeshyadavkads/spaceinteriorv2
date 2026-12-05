'use client';

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useId } from 'react';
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

const TOTAL_DURATION_MS = 3800;
const BLOCK_BASE_SIZE = 100;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 5);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Computes Stage 1 viewport rectangles matching the oversized "Animation 1" composition:
 * giant color bars spanning top-to-bottom on the right/center, with no text visible yet.
 */
function getStage1BlockRects(vw: number, vh: number): RectBox[] {
  if (vw < 768) {
    return [
      { x: 0.24 * vw, y: 0.28 * vh, w: 0.10 * vw, h: 0.40 * vh }, // 1: Orange-Red (hidden initially)
      { x: 0.16 * vw, y: 0.28 * vh, w: 0.032 * vw, h: 0.40 * vh }, // 2: Peach left strip
      { x: 0.185 * vw, y: 0, w: 0.028 * vw, h: 0.325 * vh }, // 3: Thin Navy top pillar
      { x: 0.192 * vw, y: 0.28 * vh, w: 0.788 * vw, h: 0.72 * vh }, // 4: Lime Green backdrop panel
      { x: 0.52 * vw, y: 0, w: 0.11 * vw, h: 0.28 * vh }, // 5: Wide Navy top pillar
      { x: 0.48 * vw, y: 0.28 * vh, w: 0.10 * vw, h: 0.40 * vh }, // 6: Salmon (hidden initially)
      { x: 0.295 * vw, y: 0.28 * vh, w: 0.665 * vw, h: 0.72 * vh }, // 7: Giant Magenta foreground square
    ];
  }

  return [
    { x: 0.40 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh }, // 1: Orange-Red (hidden initially)
    { x: 0.348 * vw, y: 0.27 * vh, w: 0.025 * vw, h: 0.41 * vh }, // 2: Peach left strip
    { x: 0.368 * vw, y: 0, w: 0.020 * vw, h: 0.315 * vh }, // 3: Thin Navy top pillar
    { x: 0.373 * vw, y: 0.27 * vh, w: 0.615 * vw, h: 0.73 * vh }, // 4: Lime Green backdrop panel
    { x: 0.634 * vw, y: 0, w: 0.082 * vw, h: 0.27 * vh }, // 5: Wide Navy top pillar
    { x: 0.58 * vw, y: 0.27 * vh, w: 0.08 * vw, h: 0.41 * vh }, // 6: Salmon (hidden initially)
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

function applyBlockTransform(el: HTMLDivElement | null, rect: RectBox, opacity: number): void {
  if (!el) return;
  el.style.left = '0px';
  el.style.top = '0px';
  el.style.width = `${BLOCK_BASE_SIZE}px`;
  el.style.height = `${BLOCK_BASE_SIZE}px`;
  el.style.transform = `translate3d(${rect.x.toFixed(2)}px, ${rect.y.toFixed(2)}px, 0) scale(${(rect.w / BLOCK_BASE_SIZE).toFixed(5)}, ${(rect.h / BLOCK_BASE_SIZE).toFixed(5)})`;
  el.style.opacity = opacity.toFixed(3);
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const Hero: React.FC<HeroProps> = ({ onAnimationComplete }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSkip, setShowSkip] = useState(true);
  const [headingTextVisible, setHeadingTextVisible] = useState(false);

  const uid = useId();
  const spaceClipId = `hero-space-clip-${uid}`;
  const interriozClipId = `hero-interrioz-clip-${uid}`;
  const taglineClipId = `hero-tagline-clip-${uid}`;

  const headingSlotRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const spaceLineRef = useRef<SVGGElement>(null);
  const interriozLineRef = useRef<SVGGElement>(null);
  const taglineLineRef = useRef<SVGGElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  const animFrameId = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const hasLandedRef = useRef(false);
  const isCompletedRef = useRef(false);
  const headingRevealedRef = useRef(false);
  const skipVisibleRef = useRef(true);

  const getLogoTargets = useCallback((): { stage2: LogoTarget; header: LogoTarget } => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const headerLogoWrapper = document.querySelector('.c-header__logo-wrapper');
    const headerRect = headerLogoWrapper?.getBoundingClientRect();
    const headerTarget: LogoTarget = headerRect && headerRect.width > 0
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
    const w2 = vw < 768
      ? Math.min(slotRect?.width || vw - 32, 340)
      : Math.min(Math.max(vw * 0.35, 340), Math.min(slotRect?.width || 480, 480));
    const headerBottom = headerRect ? headerRect.bottom : 76;
    const y2 = Math.max(headerBottom + 32, Math.min(vh * 0.22, 215));

    return {
      stage2: {
        x: x2,
        y: y2,
        s: w2 / LOGO_DIMENSIONS.width,
      },
      header: headerTarget,
    };
  }, []);

  const renderAtProgress = useCallback(
    (progress: number) => {
      if (typeof window === 'undefined' || isCompletedRef.current) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const stage1Rects = getStage1BlockRects(vw, vh);
      const { stage2, header } = getLogoTargets();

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
          interriozLineRef.current.style.transform = `translate3d(${(-24 * (1 - pInterrioz)).toFixed(2)}px, 0, 0)`;
        }
        if (taglineLineRef.current) {
          taglineLineRef.current.style.opacity = pTagline.toFixed(3);
          taglineLineRef.current.style.transform = `translate3d(0, ${(8 * (1 - pTagline)).toFixed(2)}px, 0)`;
        }
      };

      let overlayOpacity = 1;
      let stageOpacity = 1;

      if (progress < 0.14) {
        // STAGE 1 (Animation 1): Fullscreen white canvas with only the giant color blocks
        for (let i = 0; i < LOGO_SWATCHES.length; i++) {
          const isHiddenInitially = i === 0 || i === 5;
          applyBlockTransform(blockRefs.current[i], stage1Rects[i], isHiddenInitially ? 0 : 1);
        }
        applyWordmarkState(stage2, 0, 0, 0, 0);
      } else if (progress < 0.47) {
        // STAGE 2 (Animation 2): Simultaneously shrink blocks & reveal text on left side (upper-left)
        const raw2 = clamp01((progress - 0.14) / (0.47 - 0.14));
        // Contract giant blocks into Row 1 before INTERRIOZ reveals below to prevent vertical overlap
        const tBlocks = easeOutQuint(clamp01(raw2 / 0.72));

        for (let i = 0; i < LOGO_SWATCHES.length; i++) {
          const startRect = stage1Rects[i];
          const endRect = getSwatchTargetRect(i, stage2);
          const currentRect: RectBox = {
            x: lerp(startRect.x, endRect.x, tBlocks),
            y: lerp(startRect.y, endRect.y, tBlocks),
            w: lerp(startRect.w, endRect.w, tBlocks),
            h: lerp(startRect.h, endRect.h, tBlocks),
          };
          const blockOpacity = i === 0 || i === 5 ? clamp01((raw2 - 0.06) / 0.30) : 1;
          applyBlockTransform(blockRefs.current[i], currentRect, blockOpacity);
        }

        const pSpace = easeOutCubic(clamp01(raw2 / 0.48));
        const pInterrioz = easeOutCubic(clamp01((raw2 - 0.44) / 0.42));
        const pTagline = easeOutCubic(clamp01((raw2 - 0.54) / 0.40));
        applyWordmarkState(stage2, 1, pSpace, pInterrioz, pTagline);
      } else if (progress < 0.61) {
        // STAGE 3: Hold formed SpaceInterrioz logo cleanly in upper-left position (Animation 2)
        for (let i = 0; i < LOGO_SWATCHES.length; i++) {
          applyBlockTransform(blockRefs.current[i], getSwatchTargetRect(i, stage2), 1);
        }
        applyWordmarkState(stage2, 1);
      } else if (progress < 0.94) {
        // STAGE 4: Glide formed logo up to Header while white backdrop fades & Hero heading reveals
        const raw4 = clamp01((progress - 0.61) / (0.94 - 0.61));
        const t4 = easeInOutCubic(raw4);

        const activeLogo: LogoTarget = {
          x: lerp(stage2.x, header.x, t4),
          y: lerp(stage2.y, header.y, t4),
          s: lerp(stage2.s, header.s, t4),
        };

        for (let i = 0; i < LOGO_SWATCHES.length; i++) {
          applyBlockTransform(blockRefs.current[i], getSwatchTargetRect(i, activeLogo), 1);
        }
        applyWordmarkState(activeLogo, 1);

        overlayOpacity = Math.max(0, 1 - easeInOutCubic(clamp01((raw4 - 0.12) / 0.72)));

        // Reveal hero headline only after logo glides clear above the heading slot
        if (raw4 >= 0.56 && !headingRevealedRef.current) {
          headingRevealedRef.current = true;
          setHeadingTextVisible(true);
        }
      } else {
        // STAGE 5: Dock logo onto header cleanly and hand off to static Header logo
        for (let i = 0; i < LOGO_SWATCHES.length; i++) {
          applyBlockTransform(blockRefs.current[i], getSwatchTargetRect(i, header), 1);
        }
        applyWordmarkState(header, 1);

        overlayOpacity = 0;

        if (!hasLandedRef.current) {
          hasLandedRef.current = true;
          window.dispatchEvent(new CustomEvent('space-intro-landed'));
        }

        if (progress > 0.97) {
          stageOpacity = Math.max(0, 1 - (progress - 0.97) / 0.03);
        }
      }

      if (stageRef.current) {
        stageRef.current.style.backgroundColor = `rgba(255, 255, 255, ${overlayOpacity.toFixed(3)})`;
        stageRef.current.style.pointerEvents = overlayOpacity > 0.45 ? 'auto' : 'none';
        stageRef.current.style.opacity = stageOpacity.toFixed(3);
      }

      const shouldShowSkip = overlayOpacity > 0.45;
      if (shouldShowSkip !== skipVisibleRef.current) {
        skipVisibleRef.current = shouldShowSkip;
        setShowSkip(shouldShowSkip);
      }
    },
    [getLogoTargets]
  );

  // Sync Frame 0 geometry immediately before first paint to avoid SSR->client jump
  useIsomorphicLayoutEffect(() => {
    renderAtProgress(0);
  }, [renderAtProgress]);

  useEffect(() => {
    const tick = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / TOTAL_DURATION_MS, 1);

      renderAtProgress(progress);

      if (progress < 1 && !isCompletedRef.current) {
        animFrameId.current = requestAnimationFrame(tick);
      } else if (!isCompletedRef.current) {
        isCompletedRef.current = true;
        if (!hasLandedRef.current) {
          hasLandedRef.current = true;
          window.dispatchEvent(new CustomEvent('space-intro-landed'));
        }
        setHeadingTextVisible(true);
        setIsCompleted(true);
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }
    };

    animFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameId.current !== null) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [renderAtProgress, onAnimationComplete]);

  const handleSkip = () => {
    isCompletedRef.current = true;
    if (!hasLandedRef.current) {
      hasLandedRef.current = true;
      window.dispatchEvent(new CustomEvent('space-intro-landed'));
    }
    setHeadingTextVisible(true);
    setIsCompleted(true);
    if (onAnimationComplete) {
      onAnimationComplete();
    }
  };

  return (
    <section className="c-hero">
      {/* 4-Stage Logo & Hero Intro Overlay */}
      {!isCompleted && (
        <div
          ref={stageRef}
          className="c-hero__anim-stage"
          style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
        >
          {/* Wordmark Text Layer (Hidden in Stage 1, reveals on left in Stage 2) */}
          <div
            ref={wordmarkRef}
            className="c-hero__wordmark-box"
            style={{ opacity: 0 }}
            aria-hidden="true"
          >
            <svg
              viewBox={`0 0 ${LOGO_DIMENSIONS.width} ${LOGO_DIMENSIONS.height}`}
              width={LOGO_DIMENSIONS.width}
              height={LOGO_DIMENSIONS.height}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="c-hero__wordmark-svg"
            >
              <defs>
                <clipPath id={spaceClipId}>
                  <rect x="0" y="0" width="240" height="43" />
                </clipPath>
                <clipPath id={interriozClipId}>
                  <rect x="0" y="43" width={LOGO_DIMENSIONS.width} height="50" />
                </clipPath>
                <clipPath id={taglineClipId}>
                  <rect x="0" y="93" width={LOGO_DIMENSIONS.width} height="24" />
                </clipPath>
              </defs>

              <g ref={spaceLineRef} clipPath={`url(#${spaceClipId})`}>
                <image
                  href="/Layer_x0020_1.png"
                  x="0"
                  y="0"
                  width={LOGO_DIMENSIONS.width}
                  height={LOGO_DIMENSIONS.height}
                />
              </g>

              <g ref={interriozLineRef} clipPath={`url(#${interriozClipId})`}>
                <image
                  href="/Layer_x0020_1.png"
                  x="0"
                  y="0"
                  width={LOGO_DIMENSIONS.width}
                  height={LOGO_DIMENSIONS.height}
                />
              </g>

              <g ref={taglineLineRef} clipPath={`url(#${taglineClipId})`}>
                <image
                  href="/Layer_x0020_1.png"
                  x="0"
                  y="0"
                  width={LOGO_DIMENSIONS.width}
                  height={LOGO_DIMENSIONS.height}
                />
              </g>
            </svg>
          </div>

          {/* 7 Animated Color Swatch Blocks */}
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
        {/* Heading Slot: Reveals as logo glides to Header */}
        <div ref={headingSlotRef} className="c-hero__heading-slot">
          <div
            className={`c-hero__header ${
              headingTextVisible || isCompleted ? 'c-hero__header--visible' : ''
            }`}
          >
            <h1 className="c-hero__title">
              Transforming imaginations,
              <br />
              and Creating Spaces
            </h1>
            <p className="c-hero__subtitle">Design &amp; Build</p>
          </div>
        </div>

        {/* Panoramic Workspace Image Banner */}
        <div className="c-hero__banner">
          <div className="c-hero__image-wrapper">
            <Image
              src="/d344006b126e37995a63dc6a99bb612fa16eba96.jpg"
              alt="SpaceInterrioz modern workspace interior architecture"
              width={1400}
              height={550}
              priority
              className="c-hero__image"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
