import React from 'react';
import { cn } from '@/lib/utils';
import './Container.scss';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  fluid?: boolean;
  narrow?: boolean;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  fluid = false,
  narrow = false,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'c-container',
        fluid && 'c-container--fluid',
        narrow && 'c-container--narrow',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
