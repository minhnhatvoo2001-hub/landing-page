import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@utils/cn';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg' };
const variants = { primary: 'bg-primary text-primary-foreground shadow-soft hover:opacity-90', secondary: 'bg-surface text-surface-foreground ring-1 ring-border hover:bg-muted', ghost: 'bg-transparent text-foreground hover:bg-muted' };
const sizes = { sm: 'h-9 px-4 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-12 px-6 text-base' };

export const Button = ({ className, variant = 'primary', size = 'md', type = 'button', ...props }: ButtonProps) => (
  <button className={cn('inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50', variants[variant], sizes[size], className)} type={type} {...props} />
);
