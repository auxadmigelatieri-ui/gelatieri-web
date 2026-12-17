import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';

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
  video,
}: {
  src: string;
  srcSet?: string;
  veil?: number;
  position?: string;
  /** Optional loop from public/videos; plays only while the section is on screen */
  video?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { margin: '200px 0px 200px 0px' });
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;
    if (near) v.play().catch(() => {});
    else v.pause();
  }, [near, reduce]);
  const enter = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const through = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const side = useTransform(enter.scrollYProgress, [0, 1], [5, 0]);
  const top = useTransform(enter.scrollYProgress, [0, 1], [72, 0]);
  const clipPath = useMotionTemplate`inset(${top}px ${side}% 0px ${side}%)`;
  const y = useTransform(through.scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0">
      <motion.div className="absolute inset-0 overflow-hidden bg-cacao" style={reduce ? undefined : { clipPath }}>
        {video && !reduce ? (
          <motion.video
            ref={videoRef}
            src={near ? `${base}videos/${video}.mp4` : undefined}
            poster={`${base}images/fabrica/${src}`}
            muted
            loop
            playsInline
            preload="none"
            className="h-full w-full object-cover"
            style={{ y, scale: 1.16, objectPosition: position }}
          />
        ) : (
          <motion.img
            src={`${base}images/fabrica/${src}`}
            srcSet={srcSet?.replace(/(\S+\.webp)/g, `${base}images/fabrica/$1`)}
            sizes="100vw"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
            style={reduce ? { objectPosition: position } : { y, scale: 1.16, objectPosition: position }}
        />
        )}
        <div className="absolute inset-0 bg-cacao-deep" style={{ opacity: veil }} />
      </motion.div>
    </div>
  );
}
