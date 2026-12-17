import { useRef } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { OPENING } from '../content';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;

function Line({ progress, from, children }: { progress: MotionValue<number>; from: number; children: string }) {
  const y = useTransform(progress, [from, from + 0.12], ['110%', '0%']);
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" style={{ y }}>
        {children}
      </motion.span>
    </span>
  );
}

/** The gelato photo grows from a framed window to the whole screen, then carries one sentence. */
export function Opening() {
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const startY = wide ? 18 : 24;
  const startX = wide ? 27 : 9;
  // Opacity is driven by a native scroll timeline, so its keyframes must cover 0 and 1.
  const top = useTransform(p, [0, 0.5], [startY, 0]);
  const side = useTransform(p, [0, 0.5], [startX, 0]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}%)`;
  const scale = useTransform(p, [0, 1], [1.22, 1]);
  const frame = useTransform(p, [0, 0.12, 1], [1, 0, 0]);
  const wash = useTransform(p, [0, 0.42, 0.62, 1], [0, 0, 0.34, 0.34]);
  const note = useTransform(p, [0, 0.76, 0.86, 1], [0, 0, 1, 1]);

  const photo = (
    <img
      src={`${base}images/fabrica/vainilla-2400.webp`}
      srcSet={`${base}images/fabrica/vainilla-1200.webp 1200w, ${base}images/fabrica/vainilla-2400.webp 2400w`}
      sizes="100vw"
      alt="Gelato de vainilla recién hecho en la fábrica"
      loading="lazy"
      className="h-full w-full object-cover"
    />
  );
  const heading = 't-display text-[clamp(2.3rem,1.1rem+5.2vw,6rem)] text-cacao';

  if (reduce) {
    return (
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-panna">
        <div className="absolute inset-0">{photo}</div>
        <div className="absolute inset-0 bg-panna opacity-35" />
        <div className="relative px-5 text-center">
          <h2 className={heading}>
            {OPENING.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="t-quote mt-6 text-[clamp(1.3rem,1.1rem+0.8vw,1.9rem)] text-cacao">{OPENING.note}</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[240vh] bg-cacao">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
          <motion.div className="h-full w-full" style={{ scale }}>
            {photo}
          </motion.div>
          <motion.div className="absolute inset-0 bg-panna" style={{ opacity: wash }} />
        </motion.div>

        <motion.div
          aria-hidden
          className="pointer-events-none absolute"
          style={{ top: `${startY}%`, bottom: `${startY}%`, left: `${startX}%`, right: `${startX}%`, opacity: frame }}
        >
          <span className="absolute -inset-[22px] border-2 border-miele" />
          <span className="absolute -inset-[10px] border border-miele/60" />
        </motion.div>

        <div className="absolute inset-0 grid place-items-center px-5 text-center">
          <div>
            <h2 className={heading}>
              {OPENING.lines.map((l, i) => (
                <Line key={l} progress={p} from={0.5 + i * 0.09}>
                  {l}
                </Line>
              ))}
            </h2>
            <motion.p className="t-quote mt-6 text-[clamp(1.3rem,1.1rem+0.8vw,1.9rem)] font-medium text-cacao" style={{ opacity: note }}>
              {OPENING.note}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
