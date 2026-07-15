import type { HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

type ContainerProps = HTMLAttributes<HTMLDivElement> & { size?: 'default' | 'narrow' | 'wide' };

const sizes = { default: 'max-w-[1180px]', narrow: 'max-w-3xl', wide: 'max-w-[1320px]' };

export const Container = ({ className, size = 'default', ...props }: ContainerProps) => (
  <div className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', sizes[size], className)} {...props} />
);
