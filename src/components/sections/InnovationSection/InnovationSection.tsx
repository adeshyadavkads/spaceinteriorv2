'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container/Container';
import './InnovationSection.scss';

interface InnovationSlide {
  id: string;
  title: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
}

const SLIDES: InnovationSlide[] = [
  {
    id: 'innovation',
    title: 'Innovation',
    paragraphs: [
      'We bring fresh thinking to corporate workspace interior execution. By combining ergonomic planning, precision architecture, and in-house manufacturing, our team ensures turnkey delivery that enhances productivity, employee well-being, and brand identity.',
      'From concept development to the final handover, every square foot is crafted with uncompromising quality and structural excellence.',
    ],
    imageSrc: '/728dafc3d393261285674a4449aeadc9ec058237.jpg',
    imageAlt: 'Innovative corporate office lounge interior',
  },
  {
    id: 'design',
    title: 'Design',
    paragraphs: [
      'We bring fresh thinking to both designing and making, applying innovation in space planning as well as manufacturing, so ideas translate into workspaces built with precision, efficiency, and reliable delivery.',
    ],
    imageSrc: '/d344006b126e37995a63dc6a99bb612fa16eba96.jpg',
    imageAlt: 'Modern corporate workspace design and spatial planning',
  },
  {
    id: 'zen',
    title: 'Zen',
    paragraphs: [
      'We craft serene, balanced work environments where acoustics, natural light, and tactile materiality come together to foster focus, well-being, and lasting calm.',
      'Every detail is thoughtfully proportioned to support people-first workplaces that endure.',
    ],
    imageSrc: '/Rectangle 12.png',
    imageAlt: 'Calm, balanced corporate reception and lounge interior',
  },
];

export const InnovationSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const isAnimatingRef = useRef(false);

  const handleNext = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const current = activeIndex;
    const next = (current + 1) % SLIDES.length;
    setPrevIndex(current);
    setActiveIndex(next);

    window.setTimeout(() => {
      setPrevIndex(null);
      isAnimatingRef.current = false;
    }, 600);
  };

  const nextSlideTitle = SLIDES[(activeIndex + 1) % SLIDES.length].title;

  return (
    <section className="c-innovation" id="process">
      <Container>
        <div className="c-innovation__viewport">
          {SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const isLeaving = index === prevIndex;

            let stateClass = '';
            if (isActive && prevIndex !== null) {
              stateClass = 'is-entering';
            } else if (isActive) {
              stateClass = 'is-active';
            } else if (isLeaving) {
              stateClass = 'is-leaving';
            }

            return (
              <div
                key={slide.id}
                className={`c-innovation__wrapper ${stateClass}`}
                aria-hidden={!isActive}
              >
                {/* Left Block: Lime Green Content Card */}
                <div className="c-innovation__card">
                  <h3 className="c-innovation__title">{slide.title}</h3>
                  {slide.paragraphs.map((text, pIdx) => (
                    <p key={pIdx} className="c-innovation__text">
                      {text}
                    </p>
                  ))}
                </div>

                {/* Right Block: Image Showcase */}
                <div className="c-innovation__image-box">
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    width={800}
                    height={500}
                    className="c-innovation__image"
                  />
                </div>
              </div>
            );
          })}

          {/* Vertical Slider Next Arrow Button */}
          <button
            type="button"
            className="c-innovation__next-btn"
            onClick={handleNext}
            aria-label={`Next slide: ${nextSlideTitle}`}
          >
            <svg
              width="18"
              height="11"
              viewBox="0 0 20 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="0,11 10,0 20,11 16.8,11 10,3.4 3.2,11" />
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
};
