import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './BuildShowcase.scss';

export const BuildShowcase: React.FC = () => {
  return (
    <section className="c-build-showcase" id="build">
      <Container>
        <div className="c-build-showcase__layout">
          {/* Left Column: Build Info */}
          <div className="c-build-showcase__left">
            <span className="c-build-showcase__tag">B U I L D</span>
            <h2 className="c-build-showcase__title">
              Design &amp;<br />
              Build
            </h2>

            <div className="c-build-showcase__project-meta">
              <p className="c-build-showcase__client">Deloitte</p>
              <p className="c-build-showcase__location">Mumbai, 20,000 sft</p>
            </div>

            <p className="c-build-showcase__description">
              Operating commercial<br />
              interior solutions across<br />
              India.
            </p>
          </div>

          {/* Center Column: Deloitte Workspace Visual */}
          <div className="c-build-showcase__center">
            <div className="c-build-showcase__image-wrapper">
              <Image
                src="/Rectangle 17.png"
                alt="Deloitte Mumbai workspace design and build execution"
                width={600}
                height={600}
                className="c-build-showcase__image"
              />
            </div>
          </div>

          {/* Right Column: Next Project Navigation */}
          <div className="c-build-showcase__right">
            <Link href="#projects" className="c-build-showcase__next-link">
              <svg
                width="10"
                height="16"
                viewBox="0 0 12 20"
                fill="currentColor"
                className="c-build-showcase__arrow"
                aria-hidden="true"
              >
                <polygon points="0,0 11,10 0,20 0,16.8 7.6,10 0,3.2" />
              </svg>
              <span>Hundai</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
