import React from 'react';
import { Container } from '@/components/ui/Container/Container';
import './BeliefSection.scss';

export const BeliefSection: React.FC = () => {
  return (
    <section className="c-belief-section">
      <Container>
        <div className="c-belief-section__content">
          <span className="c-belief-section__tag">THE BELIEF</span>
          <h2 className="c-belief-section__quote">
            Dreams become realities on commitments, execution, and relationships..
          </h2>
        </div>
      </Container>
    </section>
  );
};
