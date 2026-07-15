import type { HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('rounded-3xl border border-border bg-surface p-6 text-surface-foreground shadow-soft', className)} {...props} />
);
