'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './StatsSection.scss';

export const StatsSection: React.FC = () => {
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const [leftVisible, setLeftVisible] = useState(false);
  const [centerVisible, setCenterVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setLeftVisible(true);
      setCenterVisible(true);
      setRightVisible(true);
      return;
    }

    let introFinished = false;
    const seen = { left: false, center: false, right: false };

    const flushVisible = () => {
      const canReveal = introFinished || window.scrollY > 80;
      if (!canReveal) return;
      if (seen.left) setLeftVisible(true);
      if (seen.center) setCenterVisible(true);
      if (seen.right) setRightVisible(true);
    };

    const handleIntroLanded = () => {
      introFinished = true;
      flushVisible();
    };

    window.addEventListener('space-intro-landed', handleIntroLanded);

    const introFallbackTimer = window.setTimeout(() => {
      introFinished = true;
      flushVisible();
    }, 4800);

    const targets: Array<{ el: HTMLElement | null; key: keyof typeof seen }> = [
      { el: leftRef.current, key: 'left' },
      { el: centerRef.current, key: 'center' },
      { el: rightRef.current, key: 'right' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const match = targets.find((t) => t.el === entry.target);
          if (!match) continue;
          // Trigger when the element enters the middle/lower viewport or if already scrolled past
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            seen[match.key] = true;
            observer.unobserve(entry.target);
          }
        }
        flushVisible();
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -16% 0px',
      }
    );

    for (const target of targets) {
      if (target.el) {
        observer.observe(target.el);
      }
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('space-intro-landed', handleIntroLanded);
      window.clearTimeout(introFallbackTimer);
    };
  }, []);

  return (
    <section className="c-stats-section" id="about">
      <Container>
        <div className="c-stats-section__grid">
          {/* Left Column: Heading & CTA (glides smoothly from left) */}
          <div
            ref={leftRef}
            className={`c-stats-section__left ${leftVisible ? 'c-stats-section__left--visible' : ''}`}
          >
            <h2 className="c-stats-section__headline">
              Design.
              <br />
              Execute.
              <br />
              Inspire.
            </h2>
            <div className="c-stats-section__divider"></div>
            <Link href="#about" className="c-stats-section__link">
              <span>About SpaceInterrioz</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="c-stats-section__link-icon"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </Link>
          </div>

          {/* Center Column: Vertical Feature Image */}
          <div
            ref={centerRef}
            className={`c-stats-section__center ${centerVisible ? 'c-stats-section__center--visible' : ''}`}
          >
            <div className="c-stats-section__image-card">
              <Image
                src="/Rectangle.png"
                alt="SpaceInterrioz architectural design and interior execution"
                width={400}
                height={550}
                className="c-stats-section__image"
                priority
              />
            </div>
          </div>

          {/* Right Column: Key Metrics (rise smoothly from bottom one by one) */}
          <div
            ref={rightRef}
            className={`c-stats-section__right ${rightVisible ? 'c-stats-section__right--visible' : ''}`}
          >
            <div className="c-stats-section__metric-slot">
              <div className="c-stats-section__metric c-stats-section__metric--first">
                <span className="c-stats-section__metric-number">100+</span>
                <span className="c-stats-section__metric-label">PROJECTS</span>
              </div>
            </div>

            <div className="c-stats-section__metric-slot">
              <div className="c-stats-section__metric c-stats-section__metric--second">
                <span className="c-stats-section__metric-number">2+</span>
                <span className="c-stats-section__metric-label">
                  MILLION SFT
                  <br />
                  DELIVERED
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
