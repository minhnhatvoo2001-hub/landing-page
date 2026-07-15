import { animate, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type CountUpProps = { from?: number; to: number; duration?: number; formatter?: (value: number) => string; className?: string };

export const CountUp = ({ from = 0, to, duration = 1.5, formatter = (value) => Math.round(value).toLocaleString(), className }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const value = useMotionValue(from);
  const rounded = useTransform(value, formatter);
  const [display, setDisplay] = useState(formatter(from));

  useEffect(() => rounded.on('change', setDisplay), [rounded]);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, { duration, ease: 'easeOut' });
    return controls.stop;
  }, [duration, inView, to, value]);

  return <span className={className} ref={ref}>{display}</span>;
};
