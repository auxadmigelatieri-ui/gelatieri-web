import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EASE, Reveal } from '../components/motion';
import { TEXTURES } from '../content';

const base = import.meta.env.BASE_URL;
const INTERVAL = 3400;

/** Lucciano's "maestro" band: a wide frame where our textures change on their own. */
export function Craft({ onOpenKit }: { onOpenKit: () => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -20% 0px' });
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || !inView || paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % TEXTURES.length), INTERVAL);
    return () => window.clearInterval(t);
  }, [reduce, inView, paused]);

  // preload the next frame so the change never flashes
  useEffect(() => {
    const next = new Image();
    next.src = `${base}images/fabrica/${TEXTURES[(i + 1) % TEXTURES.length].src}.webp`;
  }, [i]);

  const t = TEXTURES[i];
  return (
    <section aria-label="El oficio del gelato" className="surface-dark relative overflow-hidden bg-cacao-deep">
      <div ref={ref} className="relative grid min-h-[min(88svh,860px)] lg:grid-cols-12">
        <div
          className="relative order-1 min-h-[58svh] overflow-hidden lg:order-2 lg:col-span-8 lg:min-h-0"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={t.src}
              src={`${base}images/fabrica/${t.src}.webp`}
              alt={t.caption}
              className="absolute inset-0 h-full w-full object-cover"
              initial={reduce ? false : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.0, transition: { opacity: { duration: 1.1, ease: EASE }, scale: { duration: 5, ease: 'linear' } } }}
              exit={{ opacity: 0, transition: { duration: 1.1, delay: 0.15 } }}
            />
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-cacao-deep/70 via-transparent to-transparent max-lg:bg-gradient-to-t" />
        </div>

        <div className="container-x relative z-[1] order-2 flex flex-col justify-center py-16 lg:order-1 lg:col-span-4 lg:py-24 lg:pr-0">
          <Reveal y={12}>
            <p className="t-label">#ElOficioDelGelato</p>
          </Reveal>
          <Reveal y={24} delay={0.06}>
            <h2 className="t-display mt-6 text-[clamp(3rem,1.6rem+5vw,6.4rem)] leading-[0.95] lg:-mr-[24%]">
              Hecho
              <br />
              <em>a mano,</em>
              <br />
              lote por lote
            </h2>
          </Reveal>
          <div className="mt-10 flex items-center gap-4" aria-live="polite">
            <span className="t-label tabular text-panna">
              {String(i + 1).padStart(2, '0')} / {String(TEXTURES.length).padStart(2, '0')}
            </span>
            <span aria-hidden className="h-px w-10 bg-miele" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={t.src}
                className="text-[14px] text-panna-soft"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {t.caption}
              </motion.span>
            </AnimatePresence>
          </div>
          <Reveal delay={0.2}>
            <button type="button" className="btn btn-line mt-10" onClick={onOpenKit}>
              Probar nuestros sabores
              <ArrowRight aria-hidden />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
