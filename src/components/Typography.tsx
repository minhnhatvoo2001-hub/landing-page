import type { ElementType } from 'react';
import type { PolymorphicProps } from '@/types/polymorphic';
import { cn } from '@utils/cn';

type TypographyVariant = 'eyebrow' | 'h1' | 'h2' | 'h3' | 'lead' | 'body' | 'small';
type TypographyProps<T extends ElementType> = PolymorphicProps<T> & { variant?: TypographyVariant };

const defaults: Record<TypographyVariant, ElementType> = { eyebrow: 'p', h1: 'h1', h2: 'h2', h3: 'h3', lead: 'p', body: 'p', small: 'p' };
const variants: Record<TypographyVariant, string> = {
  eyebrow: 'text-sm font-semibold uppercase tracking-[0.28em] text-primary',
  h1: 'font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl',
  h2: 'font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl',
  h3: 'font-display text-2xl font-semibold tracking-tight sm:text-3xl',
  lead: 'text-lg leading-8 text-muted-foreground sm:text-xl',
  body: 'text-base leading-7 text-muted-foreground',
  small: 'text-sm leading-6 text-muted-foreground',
};

export const Typography = <T extends ElementType = 'p'>({ as, variant = 'body', className, ...props }: TypographyProps<T>) => {
  const Component = as ?? defaults[variant];
  return <Component className={cn(variants[variant], className)} {...props} />;
};
