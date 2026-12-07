'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './StructuredProcessSection.scss';

interface ProcessStep {
  id: string;
  label: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'design',
    label: 'Design',
    description: 'Understand the brief, then plan and present.',
    imageSrc: '/728dafc3d393261285674a4449aeadc9ec058237.jpg',
    imageAlt: 'Corporate workspace design concept and lounge planning',
  },
  {
    id: 'mobilisation',
    label: 'Mobilisation',
    description: 'Survey, brief, and deploy the site team.',
    imageSrc: '/d344006b126e37995a63dc6a99bb612fa16eba96.jpg',
    imageAlt: 'Site mobilisation and open office spatial layout',
  },
  {
    id: 'procurement',
    label: 'Procurement',
    description: 'Approve samples, shop drawings, and mock-ups.',
    imageSrc: '/Rectangle 12.png',
    imageAlt: 'Approved interior finishes, acoustic ceiling, and custom furniture',
  },
  {
    id: 'execution',
    label: 'Execution',
    description: 'Coordinate MEP, check quality, and track safety.',
    imageSrc: '/59c314f2d4081980b51c43f0d3bc5fc7c479f327.jpg',
    imageAlt: 'Architectural glazing, MEP integration, and quality execution',
  },
  {
    id: 'handover',
    label: 'Handover',
    description: 'De-snag, train your facility team, and close out.',
    imageSrc: '/Rectangle 17.png',
    imageAlt: 'Completed corporate reception ready for client handover',
  },
  {
    id: 'dlp',
    label: 'Defects Liability Period (DLP)',
    description: 'Maintenance and technical support.',
    imageSrc: '/d344006b126e37995a63dc6a99bb612fa16eba96.jpg',
    imageAlt: 'Post-handover workspace maintenance and technical support',
  },
];

export const StructuredProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section className="c-process-section" id="structured-process">
      <Container>
        <div className="c-process-section__layout">
          {/* Left Column: Structured 6-Step SOP */}
          <div className="c-process-section__left">
            <h2 className="c-process-section__title">
              A structured
              <br />
              process
            </h2>
            <p className="c-process-section__subtitle">The time-tested 6 step SOP.</p>

            <ul className="c-process-section__list" role="list">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={step.id} className="c-process-section__item">
                    <button
                      type="button"
                      className={`c-process-section__step-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                    >
                      <span className="c-process-section__bullet" aria-hidden="true" />
                      <span className="c-process-section__step-copy">
                        <span className="c-process-section__step-label">{step.label}:</span>{' '}
                        <span className="c-process-section__step-desc">{step.description}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <Link href="#why-spaceinterrioz" className="c-process-section__cta">
              <span>Why SpaceInterrioz?</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="c-process-section__cta-arrow"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </div>

          {/* Right Column: Respective Step Image */}
          <div className="c-process-section__right">
            <div className="c-process-section__image-frame">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.id}
                  className={`c-process-section__image-slide ${
                    index === activeIndex ? 'is-visible' : ''
                  }`}
                  aria-hidden={index !== activeIndex}
                >
                  <Image
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="c-process-section__image"
                  />
                </div>
              ))}

              <div className="c-process-section__caption">
                <span className="c-process-section__caption-step">
                  0{activeIndex + 1} / {activeStep.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
