import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './WowSection.scss';

interface ServicePillar {
  id: string;
  titleLines: string[];
  description: string;
  imageSrc: string;
  imageAlt: string;
  variant: 'blue' | 'lime' | 'orange';
  href: string;
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'design',
    titleLines: ['Design'],
    description: 'In-house Design Studio that focuses on design systems and functionality.',
    imageSrc: '/728dafc3d393261285674a4449aeadc9ec058237.jpg',
    imageAlt: 'Modern corporate office lounge designed by SpaceInterrioz',
    variant: 'blue',
    href: '#projects',
  },
  {
    id: 'design-build',
    titleLines: ['Design', '& Build'],
    description: 'The perfect blend of design expertise and experienced Build execution.',
    imageSrc: '/d344006b126e37995a63dc6a99bb612fa16eba96.jpg',
    imageAlt: 'Integrated design and build workspace interior',
    variant: 'lime',
    href: '#build',
  },
  {
    id: 'build',
    titleLines: ['Build'],
    description: 'A professional Build team ensures perfection and timely delivery.',
    imageSrc: '/Rectangle 12.png',
    imageAlt: 'Precision built corporate reception and glass partition interior',
    variant: 'orange',
    href: '#build',
  },
];

export const WowSection: React.FC = () => {
  return (
    <section className="c-wow-section" id="wow-delivery">
      <Container>
        <div className="c-wow-section__inner">
          {/* Header Intro */}
          <div className="c-wow-section__header">
            <p className="c-wow-section__eyebrow">We create the</p>
            <div className="c-wow-section__indented">
              <h2 className="c-wow-section__headline">WOWWW!</h2>
              <p className="c-wow-section__description">
                Every action contributes towards making the WOW delivery reliable... Checking that
                the solution delivers the expected, every drawing tested, the mock-ups checked and
                approved, and every joinery piece that is made exactly to the specification.
              </p>
            </div>
          </div>

          {/* White Panel with 3 Service Cards */}
          <div className="c-wow-section__panel">
            <div className="c-wow-section__grid">
              {SERVICE_PILLARS.map((pillar) => (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className={`c-wow-section__card c-wow-section__card--${pillar.variant}`}
                >
                  <div className="c-wow-section__card-body">
                    <div>
                      <h3 className="c-wow-section__card-title">
                        {pillar.titleLines.map((line, idx) => (
                          <React.Fragment key={line}>
                            {line}
                            {idx < pillar.titleLines.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h3>
                      <p className="c-wow-section__card-text">{pillar.description}</p>
                    </div>

                    <span className="c-wow-section__card-arrow" aria-hidden="true">
                      <svg
                        width="13"
                        height="22"
                        viewBox="0 0 12 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <polygon points="0,0 11,10 0,20 0,16.8 7.6,10 0,3.2" />
                      </svg>
                    </span>
                  </div>

                  <div className="c-wow-section__card-media">
                    <Image
                      src={pillar.imageSrc}
                      alt={pillar.imageAlt}
                      width={500}
                      height={220}
                      className="c-wow-section__card-image"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
