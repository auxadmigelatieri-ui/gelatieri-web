import { useRef } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';

const base = import.meta.env.BASE_URL;

/**
 * Full-bleed photo behind a section. It opens from a slightly smaller window
 * as the section enters, under a flat Cacao veil that keeps the text readable.
 */
export function PhotoBackdrop({
  src,
  srcSet,
  veil = 0.72,
  position = 'center',
}: {
  src: string;
  srcSet?: string;
  veil?: number;
  position?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const enter = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const through = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const side = useTransform(enter.scrollYProgress, [0, 1], [5, 0]);
  const top = useTransform(enter.scrollYProgress, [0, 1], [72, 0]);
  const clipPath = useMotionTemplate`inset(${top}px ${side}% 0px ${side}%)`;
  const y = useTransform(through.scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0">
      <motion.div className="absolute inset-0 overflow-hidden bg-cacao" style={reduce ? undefined : { clipPath }}>
        <motion.img
          src={`${base}images/fabrica/${src}`}
          srcSet={srcSet?.replace(/(\S+\.webp)/g, `${base}images/fabrica/$1`)}
          sizes="100vw"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          style={reduce ? { objectPosition: position } : { y, scale: 1.16, objectPosition: position }}
        />
        <div className="absolute inset-0 bg-cacao-deep" style={{ opacity: veil }} />
      </motion.div>
    </div>
  );
}
