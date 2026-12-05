import React from 'react';
import { cn } from '@/lib/utils';
import './Button.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  isFullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isFullWidth = false,
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        'c-btn',
        `c-btn--${variant}`,
        `c-btn--${size}`,
        isFullWidth && 'c-btn--full-width',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
