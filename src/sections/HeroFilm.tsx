import { useRef, type ReactNode } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HERO } from '../content';
import { EASE } from '../components/motion';
import { useInlineVideo } from '../lib/useInlineVideo';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;
const VIDEO = `${base}videos/portada.mp4`;
const POSTER = `${base}videos/portada.jpg`;

// Scroll map of the pinned film (0 → 1 over the section):
//   0.00–0.45  the small film between the words grows to fill the screen
//   0.45–1.00  the film plays full bleed and the statement rises over it
const GROW_END = 0.45;

export function HeroFilm({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useInlineVideo(videoRef, !reduce);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // growth of the film window: from a small box between the words to full bleed
  const grow = useTransform(p, [0, GROW_END], [0, 1], { clamp: true });
  const inv = useTransform(grow, (g) => 1 - easeInOut(g));
  const clipPath = useMotionTemplate`inset(calc((50% - var(--box-h) / 2 - var(--box-shift)) * ${inv}) calc((50% - var(--box-w) / 2) * ${inv}) calc((50% - var(--box-h) / 2 + var(--box-shift)) * ${inv}) calc((50% - var(--box-w) / 2) * ${inv}))`;
  const filmScale = useTransform(grow, [0, 1], [1.35, 1]);
  // words part to the sides on wide screens, above and below on phones
  const firstShift = useTransform(grow, [0, 1], wide ? ['0vw', '-28vw'] : ['0svh', '-26svh']);
  const secondShift = useTransform(grow, [0, 1], wide ? ['0vw', '28vw'] : ['0svh', '26svh']);
  const wordsOpacity = useTransform(grow, [0, 0.55, 1], [1, 0.25, 0]);
  const veil = useTransform(grow, [0.5, 1], [0, 1]);
  // the statement appears once the film fills the screen
  // (scroll-linked opacity runs on the native scroll timeline: offsets stay inside 0..1 and cover both ends)
  const textOpacity = useTransform(p, [0, GROW_END, GROW_END + 0.12, 1], [0, 0, 1, 1]);
  const textY = useTransform(p, [GROW_END, GROW_END + 0.16], [48, 0], { clamp: true });

  if (reduce) return <HeroStill />;

  return (
    <section ref={ref} id="inicio" aria-label="Gelatieri, la fábrica del helado" className="surface-light relative h-[300svh] bg-panna">
      <div className="hero-film sticky top-0 h-[100svh] overflow-hidden">
        {/* film */}
        <motion.div className="absolute inset-0 overflow-hidden bg-cacao" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: filmScale }}>
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={VIDEO}
              poster={POSTER}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              disablePictureInPicture
              aria-hidden
            />
          </motion.div>
          {/* the edit's film grain, kept out of the video file so it stays light */}
          <div aria-hidden className="film-grain" />
          <motion.div aria-hidden className="hero-film-veil absolute inset-0" style={{ opacity: veil }} />
        </motion.div>

        {/* title with the film in the middle */}
        <h1 className="hero-title pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <motion.span style={wide ? { x: firstShift, opacity: wordsOpacity } : { y: firstShift, opacity: wordsOpacity }} className="block">
            <WordRise play={play} className="t-display hero-word md:text-right">La fábrica</WordRise>
          </motion.span>
          <motion.span style={wide ? { x: secondShift, opacity: wordsOpacity } : { y: secondShift, opacity: wordsOpacity }} className="block">
            <WordRise play={play} delay={0.12} className="t-display hero-word">
              del helado
            </WordRise>
          </motion.span>
        </h1>

        {/* statement over the full film */}
        <motion.div className="surface-dark pointer-events-none absolute inset-x-0 bottom-0" style={{ opacity: textOpacity }}>
          <motion.div className="container-x pb-[clamp(48px,10vh,104px)]" style={{ y: textY }}>
            <span aria-hidden className="rule mb-8 w-16" />
            <p className="t-display max-w-[30ch] text-[clamp(1.9rem,1.2rem+2.3vw,3.4rem)] leading-[1.1]">{HERO.film}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function WordRise({ children, className, play, delay = 0 }: { children: ReactNode; className?: string; play: boolean; delay?: number }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        animate={play ? { y: '0%' } : undefined}
        transition={{ duration: 1.3, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Reduced motion: one still frame with the title and the statement. */
function HeroStill() {
  return (
    <section id="inicio" className="surface-dark relative flex min-h-[100svh] items-end overflow-hidden bg-cacao-deep">
      <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="hero-film-veil absolute inset-0 opacity-100" />
      <div className="container-x relative pb-16">
        <h1 className="t-display t-h1">La fábrica del helado</h1>
        <p className="t-display mt-8 max-w-[24ch] text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] leading-[1.12]">{HERO.film}</p>
      </div>
    </section>
  );
}
