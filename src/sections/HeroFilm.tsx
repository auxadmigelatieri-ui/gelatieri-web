import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CHAPTERS, HERO } from '../content';
import { EASE } from '../components/motion';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;
const video = (name: string) => `${base}videos/${name}.mp4`;
const poster = (name: string) => `${base}videos/${name}.jpg`;

interface HeroFilmProps {
  play: boolean;
  onOpenQuote: () => void;
  onOpenKit: () => void;
}

// Scroll map of the pinned film (0 → 1 over the section):
//   0.00–0.20  the small film between the words grows to fill the screen
//   0.20–1.00  three scenes; each new one rises over the last with an arched edge
const GROW_END = 0.2;
const SCENE_STARTS = [0.2, 0.47, 0.74];
const WIPE = 0.1;

export function HeroFilm({ play, onOpenQuote, onOpenKit }: HeroFilmProps) {
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [scene, setScene] = useState(0);
  useMotionValueEvent(p, 'change', (v) => {
    const i = v < SCENE_STARTS[1] ? 0 : v < SCENE_STARTS[2] ? 1 : 2;
    setScene((s) => (s === i ? s : i));
  });

  // growth of the film window: from a small box between the words to full bleed
  const grow = useTransform(p, [0, GROW_END], [0, 1], { clamp: true });
  const inv = useTransform(grow, (g) => 1 - easeInOut(g));
  const clipPath = useMotionTemplate`inset(calc((50% - var(--box-h) / 2 - var(--box-shift)) * ${inv}) calc((50% - var(--box-w) / 2) * ${inv}) calc((50% - var(--box-h) / 2 + var(--box-shift)) * ${inv}) calc((50% - var(--box-w) / 2) * ${inv}))`;
  const filmScale = useTransform(grow, [0, 1], [1.35, 1]);
  // words part to the sides on wide screens, above and below on phones
  const firstShift = useTransform(grow, [0, 1], wide ? ['0vw', '-28vw'] : ['0svh', '-26svh']);
  const secondShift = useTransform(grow, [0, 1], wide ? ['0vw', '28vw'] : ['0svh', '26svh']);
  const wordsOpacity = useTransform(grow, [0, 0.55, 1], [1, 0.25, 0]);
  const footOpacity = useTransform(grow, [0, 0.4, 1], [1, 0, 0]);
  const veil = useTransform(grow, [0.4, 1], [0, 1]);

  if (reduce) return <HeroStill onOpenQuote={onOpenQuote} onOpenKit={onOpenKit} />;

  return (
    <section ref={ref} id="inicio" aria-label="Gelatieri, la fábrica del helado" className="surface-dark relative h-[460svh] bg-cacao-deep">
      <div className="hero-film sticky top-0 h-[100svh] overflow-hidden">
        {/* film layers */}
        <motion.div className="absolute inset-0 overflow-hidden bg-cacao" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: filmScale }}>
            <SceneVideo name={CHAPTERS[0].video} active={scene === 0} eager />
          </motion.div>
          {CHAPTERS.slice(1).map((c, i) => (
            <RisingScene key={c.video} p={p} start={SCENE_STARTS[i + 1]}>
              <SceneVideo name={c.video} active={scene === i + 1} />
            </RisingScene>
          ))}
          <motion.div aria-hidden className="hero-film-veil absolute inset-0" style={{ opacity: veil }} />
        </motion.div>

        {/* title with the film in the middle */}
        <h1 className="hero-title pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <motion.span style={wide ? { x: firstShift, opacity: wordsOpacity } : { y: firstShift, opacity: wordsOpacity }} className="block">
            <WordRise play={play} className="t-display hero-word md:text-right">La fábrica</WordRise>
          </motion.span>
          <motion.span style={wide ? { x: secondShift, opacity: wordsOpacity } : { y: secondShift, opacity: wordsOpacity }} className="block">
            <WordRise play={play} delay={0.12} className="t-display hero-word">
              <em>del helado</em>
            </WordRise>
          </motion.span>
        </h1>

        <motion.div
          className="container-x absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-[clamp(28px,5vh,56px)] md:flex-row md:items-end md:justify-between"
          style={{ opacity: footOpacity }}
        >
          <motion.p
            className="hidden max-w-[44ch] text-[14.5px] leading-relaxed text-panna-soft md:block"
            initial={{ opacity: 0, y: 14 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
          >
            {HERO.text}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
          >
            <button type="button" className="btn btn-solid" onClick={onOpenQuote}>
              Cotizar
              <ArrowRight aria-hidden />
            </button>
            <button type="button" className="btn btn-line" onClick={onOpenKit}>
              Pedir muestras
            </button>
          </motion.div>
        </motion.div>

        {/* scene captions */}
        {CHAPTERS.map((c, i) => (
          <SceneCaption key={c.video} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function RisingScene({ p, start, children }: { p: MotionValue<number>; start: number; children: ReactNode }) {
  // an ellipse anchored under the bottom edge grows until it covers the frame: the arched wipe of Torra
  const r = useTransform(p, [start - WIPE, start], [0, 165], { clamp: true });
  const clipPath = useMotionTemplate`ellipse(125% ${r}% at 50% 100%)`;
  const y = useTransform(p, [start - WIPE, start], ['14%', '0%'], { clamp: true });
  return (
    <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
      <motion.div className="absolute inset-0" style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function SceneVideo({ name, active, eager = false }: { name: string; active: boolean; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(eager);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) {
      setRequested(true);
      v.play().catch(() => {});
    } else if (!eager) {
      v.pause();
    }
  }, [active, eager]);
  // warm the next scenes once the visitor starts scrolling
  useEffect(() => {
    if (eager) return;
    const t = window.setTimeout(() => setRequested(true), 2500);
    return () => window.clearTimeout(t);
  }, [eager]);
  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      src={requested ? video(name) : undefined}
      poster={poster(name)}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? 'auto' : 'none'}
      aria-hidden
    />
  );
}

function SceneCaption({ p, index }: { p: MotionValue<number>; index: number }) {
  const c = CHAPTERS[index];
  const start = SCENE_STARTS[index];
  const last = index === CHAPTERS.length - 1;
  const end = last ? 1 : SCENE_STARTS[index + 1];
  const inAt = index === 0 ? GROW_END + 0.02 : start + 0.01;
  // scroll-linked opacity runs on the native scroll timeline: offsets must stay inside 0..1 and cover both ends
  const opacity = useTransform(
    p,
    last ? [0, inAt, inAt + 0.05, 1] : [0, inAt, inAt + 0.05, end - 0.07, end - 0.02, 1],
    last ? [0, 0, 1, 1] : [0, 0, 1, 1, 0, 0],
  );
  const y = useTransform(p, [inAt, inAt + 0.06], [40, 0]);
  const bar = useTransform(p, [inAt, last ? 0.98 : end - 0.02], [0, 1], { clamp: true });
  return (
    <motion.div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ opacity }}>
      <div className="container-x flex items-end justify-between gap-8 pb-[clamp(36px,7vh,72px)]">
        <motion.div style={{ y }}>
          <p className="t-label text-miele">
            0{index + 1} · {c.label}
          </p>
          <p className="t-display mt-4 text-[clamp(3rem,1.8rem+5vw,6.6rem)] leading-[0.95]">
            <em>
              {c.title[0]}
              <br />
              {c.title[1]}
            </em>
          </p>
          <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-panna-soft">{c.text}</p>
        </motion.div>
        <div className="hidden shrink-0 items-center gap-4 sm:flex">
          <span className="t-label tabular text-panna">
            0{index + 1} / 0{CHAPTERS.length}
          </span>
          <span className="relative h-px w-20 bg-[color-mix(in_srgb,var(--color-panna)_25%,transparent)]">
            <motion.span className="absolute inset-0 origin-left bg-miele" style={{ scaleX: bar }} />
          </span>
        </div>
      </div>
    </motion.div>
  );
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

/** Reduced motion: one still frame, the title and the two actions. */
function HeroStill({ onOpenQuote, onOpenKit }: Omit<HeroFilmProps, 'play'>) {
  return (
    <section id="inicio" className="surface-dark relative flex min-h-[100svh] items-end overflow-hidden bg-cacao-deep">
      <img src={poster('hero')} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="hero-film-veil absolute inset-0 opacity-100" />
      <div className="container-x relative pb-16">
        <h1 className="t-display t-h1">
          La fábrica <em>del helado</em>
        </h1>
        <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-panna-soft">{HERO.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-solid" onClick={onOpenQuote}>
            Cotizar
            <ArrowRight aria-hidden />
          </button>
          <button type="button" className="btn btn-line" onClick={onOpenKit}>
            Pedir muestras
          </button>
        </div>
      </div>
    </section>
  );
}
