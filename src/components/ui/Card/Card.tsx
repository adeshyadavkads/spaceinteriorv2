import React from 'react';
import { cn } from '@/lib/utils';
import './Card.scss';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'bordered' | 'accent';
  interactive?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  interactive = false,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'c-card',
        `c-card--${variant}`,
        interactive && 'c-card--interactive',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
