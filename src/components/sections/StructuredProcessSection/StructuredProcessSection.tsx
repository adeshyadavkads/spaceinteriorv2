import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import './StructuredProcessSection.scss';

interface ProcessStep {
  id: string;
  label: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'design',
    label: 'Design',
    description: 'Understand the brief, then plan and present.',
  },
  {
    id: 'mobilisation',
    label: 'Mobilisation',
    description: 'Survey, brief, and deploy the site team.',
  },
  {
    id: 'procurement',
    label: 'Procurement',
    description: 'Approve samples, shop drawings, and mock-ups.',
  },
  {
    id: 'execution',
    label: 'Execution',
    description: 'Coordinate MEP, check quality, and track safety.',
  },
  {
    id: 'handover',
    label: 'Handover',
    description: 'De-snag, train your facility team, and close out.',
  },
  {
    id: 'dlp',
    label: 'Defects Liability Period (DLP)',
    description: 'Maintenance and technical support.',
  },
];

const FACTORY_CAPABILITIES: string[] = [
  'Custom fabrication with advanced machinery',
  'Prototypes and mock-ups by trained craftsmen',
  'Real-time 3D visuals',
  'Shop drawings and feedback',
  'Mechanical and technical inspection',
  'SOPs and equipment for installation',
];

const ChevronArrow: React.FC = () => (
  <svg
    width="10"
    height="16"
    viewBox="0 0 12 20"
    fill="currentColor"
    className="c-process-section__cta-arrow"
    aria-hidden="true"
  >
    <polygon points="0,0 11,10 0,20 0,16.8 7.6,10 0,3.2" />
  </svg>
);

export const StructuredProcessSection: React.FC = () => {
  return (
    <section className="c-process-section" id="structured-process">
      <Container>
        <div className="c-process-section__layout">
          {/* Left Column: Structured 6-Step SOP */}
          <div className="c-process-section__column">
            <h2 className="c-process-section__title">
              A structured
              <br />
              process
            </h2>
            <p className="c-process-section__subtitle">The time-tested 6 step SOP.</p>

            <ul className="c-process-section__list" role="list">
              {PROCESS_STEPS.map((step) => (
                <li key={step.id} className="c-process-section__item">
                  <span className="c-process-section__bullet" aria-hidden="true" />
                  <span className="c-process-section__copy">
                    <span className="c-process-section__step-label">{step.label}:</span>{' '}
                    <span className="c-process-section__step-desc">{step.description}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link href="#why-spaceinterrioz" className="c-process-section__cta">
              <span>Why SpaceInterrioz?</span>
              <ChevronArrow />
            </Link>
          </div>

          {/* Right Column: Factory & Capabilities */}
          <div className="c-process-section__column" id="factory-capabilities">
            <h2 className="c-process-section__title">
              Factory &amp;
              <br />
              capabilities
            </h2>
            <p className="c-process-section__subtitle">
              Built in own factory we deliver superior finishes, consistent quality, and shorter
              lead times, ensuring the final outcome stays true to the approved mock-ups.
            </p>

            <ul className="c-process-section__list" role="list">
              {FACTORY_CAPABILITIES.map((capability) => (
                <li key={capability} className="c-process-section__item">
                  <span className="c-process-section__bullet" aria-hidden="true" />
                  <span className="c-process-section__copy">{capability}</span>
                </li>
              ))}
            </ul>

            <Link href="#build" className="c-process-section__cta">
              <span>SpaceInterrioz Factory</span>
              <ChevronArrow />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
