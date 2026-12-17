import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Reveal } from '../components/motion';
import { REASONS } from '../content';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;

// Where each photo floats inside a reason (desktop), and how fast it drifts past.
// Class names are written out in full (left and mirrored) so Tailwind can see them.
const SPOTS = [
  { box: 'top-[2%] left-[42%] w-[30%]', flip: 'top-[2%] right-[42%] w-[30%]', ratio: 'aspect-[3/4]', speed: 160 },
  { box: 'top-[22%] right-[2%] w-[21%]', flip: 'top-[22%] left-[2%] w-[21%]', ratio: 'aspect-[4/5]', speed: 280 },
  { box: 'top-[62%] left-[56%] w-[27%]', flip: 'top-[62%] right-[56%] w-[27%]', ratio: 'aspect-[4/3]', speed: 90 },
] as const;

/** Torra's "Lote" chapters: what defines us, with factory photos drifting past at different speeds. */
export function Why() {
  return (
    <section id="por-que" className="surface-dark arch-top bg-cacao pb-[clamp(96px,8vw,160px)]">
      <div className="container-x pt-[clamp(48px,6vw,96px)]">
        <Reveal y={12}>
          <p className="t-label">¿Por qué Gelatieri?</p>
        </Reveal>
        <Reveal y={24} delay={0.06}>
          <h2 className="t-display t-h2 mt-6">
            Lo que <em>nos define</em>
          </h2>
        </Reveal>
      </div>
      {REASONS.map((r, i) => (
        <Reason key={r.label} index={i} />
      ))}
    </section>
  );
}

function Reason({ index }: { index: number }) {
  const r = REASONS[index];
  const flip = index % 2 === 1;
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 1024px)');
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <div ref={ref} className="relative">
      {wide ? (
        <div className="relative h-[124vh]">
          {r.photos.map((ph, k) => (
            <Drifting
              key={ph.src}
              progress={scrollYProgress}
              speed={reduce ? 0 : SPOTS[k].speed}
              className={`absolute ${flip ? SPOTS[k].flip : SPOTS[k].box}`}
            >
              <figure>
                <figcaption className="t-caption mb-2.5">{ph.caption}</figcaption>
                <div className={`${SPOTS[k].ratio} overflow-hidden bg-cacao-deep`}>
                  <img src={`${base}images/fabrica/${ph.src}`} alt={ph.caption} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </figure>
            </Drifting>
          ))}
          <div className={`container-x absolute inset-x-0 top-[46%] flex ${flip ? 'justify-end' : ''}`}>
            <ReasonText index={index} />
          </div>
        </div>
      ) : (
        <div className="container-x pt-[clamp(72px,14vw,112px)]">
          <ReasonText index={index} />
          <div className="mt-10 grid grid-cols-2 gap-3">
            {r.photos.map((ph, k) => (
              <figure key={ph.src} className={k === 2 ? 'col-span-2' : k === 1 ? 'mt-12' : ''}>
                <figcaption className="t-caption mb-2">{ph.caption}</figcaption>
                <div className={`${k === 2 ? 'aspect-[16/9]' : 'aspect-[4/5]'} overflow-hidden bg-cacao-deep`}>
                  <img src={`${base}images/fabrica/${ph.src}`} alt={ph.caption} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReasonText({ index }: { index: number }) {
  const r = REASONS[index];
  return (
    <div className="max-w-[30rem]">
      <Reveal y={12}>
        <p className="t-label text-miele">
          {String(index + 1).padStart(2, '0')} — {r.label}
        </p>
      </Reveal>
      <Reveal y={28} delay={0.06}>
        <p className="t-display mt-5 text-[clamp(2.6rem,1.7rem+3.2vw,4.8rem)] leading-[0.98]">
          <em>
            {r.title[0]}
            <br />
            {r.title[1]}
          </em>
        </p>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mt-6 max-w-[40ch] text-[15.5px] leading-relaxed text-panna-soft">{r.text}</p>
      </Reveal>
    </div>
  );
}

function Drifting({
  progress,
  speed,
  className,
  children,
}: {
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  speed: number;
  className: string;
  children: ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [speed, -speed]);
  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
