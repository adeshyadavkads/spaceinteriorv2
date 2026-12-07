import React from 'react';
import { Container } from '@/components/ui/Container/Container';
import './WhySpaceSection.scss';

export const WhySpaceSection: React.FC = () => {
  return (
    <section className="c-why-space" id="why-spaceinterrioz">
      <Container>
        <div className="c-why-space__inner">
          <div className="c-why-space__content">
            <h2 className="c-why-space__title">Why SpaceInterrioz?</h2>

            <p className="c-why-space__text">
              SpaceInterrioz has its own{' '}
              <span className="c-why-space__highlight">Design Studio</span> that understands the
              client&rsquo;s requirement and creates a contemporary functional design, a highly
              experienced professional <span className="c-why-space__highlight">Build team</span> of
              Project Managers, MEP Engineers, 300+ skilled workforce supported by a{' '}
              <span className="c-why-space__highlight">state-of-the-art Factory</span> for speedy,
              high-quality custom execution leading to timely delivery.
            </p>

            <p className="c-why-space__text">
              We are a people-first company with highest levels of ethics and transparency with a
              focus on sustainable Design and Build.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
