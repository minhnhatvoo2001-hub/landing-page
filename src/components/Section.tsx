import type { HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

export type SectionProps = HTMLAttributes<HTMLElement> & { spacing?: 'sm' | 'md' | 'lg' };
const spacingMap = { sm: 'py-12 md:py-16', md: 'py-16 md:py-24', lg: 'py-24 md:py-32' };

export const Section = ({ className, spacing = 'md', ...props }: SectionProps) => (
  <section className={cn(spacingMap[spacing], className)} {...props} />
);
