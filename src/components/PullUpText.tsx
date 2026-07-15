import { motion } from 'framer-motion';
import { pullUpLetter, staggerContainer } from '@animations/motion';
import { cn } from '@utils/cn';

type PullUpTextProps = { text: string; className?: string; letterClassName?: string };

export const PullUpText = ({ text, className, letterClassName }: PullUpTextProps) => (
  <motion.span aria-label={text} className={cn('inline-flex overflow-hidden', className)} initial="hidden" whileInView="visible" variants={staggerContainer(0.025)} viewport={{ once: true }}>
    {Array.from(text).map((letter, index) => (
      <motion.span aria-hidden="true" className={cn('inline-block', letterClassName)} key={`${letter}-${index}`} variants={pullUpLetter}>
        {letter === ' ' ? '\u00A0' : letter}
      </motion.span>
    ))}
  </motion.span>
);
