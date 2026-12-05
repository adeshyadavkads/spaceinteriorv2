import React from 'react';
import { cn } from '@/lib/utils';
import './SectionTitle.scss';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  alignment = 'left',
  className,
}) => {
  return (
    <div className={cn('c-section-title', `c-section-title--${alignment}`, className)}>
      {subtitle && <span className="c-section-title__subtitle">{subtitle}</span>}
      <h2 className="c-section-title__heading">{title}</h2>
      {description && <p className="c-section-title__description">{description}</p>}
    </div>
  );
};
