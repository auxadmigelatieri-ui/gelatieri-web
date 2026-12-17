import { useRef } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';

const base = import.meta.env.BASE_URL;

/**
 * Botanical engraving (public domain, 18th–19th century) that draws itself from
 * the root up as it crosses the viewport. Without `alt` it is decorative.
 */
export function Lamina({ name, alt, className = '' }: { name: string; alt?: string; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.98', 'end 0.62'] });
  const solid = useTransform(scrollYProgress, [0, 1], [-30, 100]);
  const edge = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const mask = useMotionTemplate`linear-gradient(to top, #000 ${solid}%, transparent ${edge}%)`;
  return (
    <div ref={ref} aria-hidden={alt ? undefined : true} className={className}>
      <motion.img
        src={`${base}images/laminas/${name}.webp`}
        alt={alt ?? ''}
        loading="lazy"
        draggable={false}
        className="h-full w-full object-contain"
        style={reduce ? undefined : { maskImage: mask, WebkitMaskImage: mask }}
      />
    </div>
  );
}
