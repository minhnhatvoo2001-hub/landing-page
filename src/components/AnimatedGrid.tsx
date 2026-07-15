import { motion } from 'framer-motion';
import { cn } from '@utils/cn';

type AnimatedGridProps = { className?: string };

export const AnimatedGrid = ({ className }: AnimatedGridProps) => (
  <motion.div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 bg-grid-pattern [background-size:48px_48px] opacity-40', className)} initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 1.2 }} />
);
