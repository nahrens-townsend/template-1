import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type SharedProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonElementProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type AnchorElementProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonElementProps | AnchorElementProps;

const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary:   'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 active:bg-brand-800',
  secondary: 'bg-earth-500 text-white hover:bg-earth-600 focus:ring-earth-400 active:bg-earth-700',
  outline:   'border-2 border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-500',
  ghost:     'text-brand-700 hover:bg-brand-50 focus:ring-brand-400',
};

const sizes = {
  sm:  'px-3 py-1.5 text-sm',
  md:  'px-5 py-2.5 text-base',
  lg:  'px-7 py-3.5 text-lg',
};

export default function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if ('href' in props && props.href !== undefined) {
    const { href, ...rest } = props as AnchorElementProps;
    return <a href={href} className={classes} {...rest}>{children}</a>;
  }
  const { ...rest } = props as ButtonElementProps;
  return <button className={classes} {...rest}>{children}</button>;
}
