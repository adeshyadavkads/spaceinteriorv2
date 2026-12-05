'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './StatsSection.scss';

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    let inView = false;
    let introFinished = false;

    const tryReveal = () => {
      if (inView && (introFinished || window.scrollY > 80)) {
        setIsVisible(true);
        observer.disconnect();
      }
    };

    const handleIntroLanded = () => {
      introFinished = true;
      tryReveal();
    };

    window.addEventListener('space-intro-landed', handleIntroLanded);

    // Fallback so the section always reveals once scrolled into view even without intro event
    const introFallbackTimer = window.setTimeout(() => {
      introFinished = true;
      tryReveal();
    }, 4600);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            inView = true;
            tryReveal();
          }
        }
      },
      { threshold: 0.22, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener('space-intro-landed', handleIntroLanded);
      window.clearTimeout(introFallbackTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`c-stats-section ${isVisible ? 'c-stats-section--visible' : ''}`}
      id="about"
    >
      <Container>
        <div className="c-stats-section__grid">
          {/* Left Column: Heading & CTA (glides smoothly from left) */}
          <div className="c-stats-section__left">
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
          <div className="c-stats-section__center">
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
          <div className="c-stats-section__right">
            <div className="c-stats-section__metric c-stats-section__metric--first">
              <span className="c-stats-section__metric-number">100+</span>
              <span className="c-stats-section__metric-label">PROJECTS</span>
            </div>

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
      </Container>
    </section>
  );
};
