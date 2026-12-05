import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './StatsSection.scss';

export const StatsSection: React.FC = () => {
  return (
    <section className="c-stats-section" id="about">
      <Container>
        <div className="c-stats-section__grid">
          {/* Left Column: Heading & CTA */}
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

          {/* Right Column: Key Metrics */}
          <div className="c-stats-section__right">
            <div className="c-stats-section__metric">
              <span className="c-stats-section__metric-number">100+</span>
              <span className="c-stats-section__metric-label">PROJECTS</span>
            </div>

            <div className="c-stats-section__metric">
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
