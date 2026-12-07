import React from 'react';
import { Container } from '@/components/ui/Container/Container';
import './StatsBannerSection.scss';

interface BannerStat {
  id: string;
  value: string;
  label: string;
}

const BANNER_STATS: BannerStat[] = [
  {
    id: 'experience',
    value: '13+',
    label: 'Years Experience',
  },
  {
    id: 'executed',
    value: '12+',
    label: 'Mln Sft Executed',
  },
  {
    id: 'professionals',
    value: '50+',
    label: 'Professionals',
  },
];

export const StatsBannerSection: React.FC = () => {
  return (
    <section className="c-stats-banner" aria-label="Company highlights">
      <Container>
        <div className="c-stats-banner__grid">
          {BANNER_STATS.map((stat) => (
            <div key={stat.id} className="c-stats-banner__item">
              <div className="c-stats-banner__value">{stat.value}</div>
              <div className="c-stats-banner__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
