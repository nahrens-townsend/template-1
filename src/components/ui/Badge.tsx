import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'green' | 'earth' | 'gray' | 'white';
  className?: string;
}

const variants = {
  green: 'bg-brand-100 text-brand-800',
  earth: 'bg-earth-100 text-earth-800',
  gray:  'bg-gray-100 text-gray-700',
  white: 'bg-white text-gray-700 shadow-sm',
};

export default function Badge({ children, variant = 'green', className }: BadgeProps) {
  return (
    <span className={cn('inline-block px-2.5 py-1 rounded-full text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  );
}
