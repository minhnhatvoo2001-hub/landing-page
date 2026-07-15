import { motion, type HTMLMotionProps } from 'framer-motion';
import { fadeUp } from '@animations/motion';
import { cn } from '@utils/cn';

type RevealProps = HTMLMotionProps<'div'> & { delay?: number };

export const Reveal = ({ className, delay = 0, variants = fadeUp, viewport = { once: true, margin: '-80px' }, ...props }: RevealProps) => (
  <motion.div className={cn(className)} initial="hidden" whileInView="visible" viewport={viewport} variants={variants} transition={{ delay }} {...props} />
);
