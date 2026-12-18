import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { DrawRule, EASE, Reveal } from '../components/motion';
import { FLAVORS, MAX_SAMPLES } from '../data/flavors';
import type { Flavor, SampleItem } from '../types';

interface FlavorsProps {
  kit: SampleItem[];
  onToggle: (f: Flavor) => void;
  onOpenKit: () => void;
}

const N = FLAVORS.length;
/** Where the scoop sits inside each photo (see herramientas/bolas_ia.py) */
const SCOOP_X = 0.4;
const SCOOP_Y = 0.6;
const SCOOP_R = 0.185;
const ACTIVE = 1.32;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Relative luminance, to choose cream or cacao text on each disc */
function isDark(hex: string) {
  const c = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] < 0.2;
}

/** Signed distance from the chosen scoop, wrapping around the shelf */
function offsetOf(i: number, index: number) {
  let d = (((i - index) % N) + N) % N;
  if (d > N / 2) d -= N;
  return d;
}

/** Lucciano's shelf: a row of scoops; the chosen one comes forward onto a disc of its own colour. */
export function Flavors({ kit, onToggle, onOpenKit }: FlavorsProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const prev = useRef<number[]>(FLAVORS.map((_, i) => offsetOf(i, 0)));
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 1280 : window.innerWidth));

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const f = FLAVORS[index];
  const inKit = kit.some((s) => s.id === f.id);
  const full = !inKit && kit.length >= MAX_SAMPLES;
  const dark = isDark(f.color);

  const slot = clamp(width * 0.2, 132, 290);
  const img = slot * 1.25;
  const disc = clamp(width * 0.27, 300, 390);
  const lineY = img * ACTIVE * SCOOP_Y + 8; // scoop centres sit on this line
  const discTop = lineY - disc * 0.06;
  const textTop = img * ACTIVE * (SCOOP_R + 0.05) + disc * 0.06 + 14; // clear of the ruffled edge
  const height = discTop + disc + 8;
  const arrow = width < 640 ? 44 : 60;

  const go = (step: number) => setIndex((i) => (i + step + N) % N);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };

  const offsets = FLAVORS.map((_, i) => offsetOf(i, index));
  // a scoop that wraps from one end of the shelf to the other jumps instead of sweeping across
  const jumped = offsets.map((d, i) => Math.abs(d - prev.current[i]) > 1);
  useEffect(() => {
    prev.current = offsets;
  });

  return (
    <section id="sabores" className="surface-light relative overflow-hidden border-t border-[var(--hairline)] bg-panna section-y">
      <div className="container-x">
        <header className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal y={12}>
              <p className="t-label">Sabores</p>
            </Reveal>
            <Reveal y={24} delay={0.06}>
              <h2 className="t-display t-h2 mt-6">
                Elige un sabor,
                <br />
                pruébalo en tu cocina
              </h2>
            </Reveal>
            <DrawRule className="mt-8 origin-left" delay={0.2} />
          </div>
          <Reveal className="self-end lg:col-span-5 lg:col-start-8" delay={0.12}>
            <p className="t-body">
              Tenemos más de 60 sabores y aquí tienes algunos. Agrega hasta {MAX_SAMPLES} a tu kit y te enviamos las muestras sin
              costo.
            </p>
          </Reveal>
        </header>
      </div>

      {/* stage */}
      <motion.div
        ref={stageRef}
        role="group"
        aria-roledescription="carrusel"
        aria-label="Sabores"
        tabIndex={0}
        onKeyDown={onKey}
        onPanEnd={(_, info) => {
          if (info.offset.x < -40) go(1);
          else if (info.offset.x > 40) go(-1);
        }}
        className="relative mt-[clamp(24px,4vw,56px)] w-full overflow-hidden outline-none focus-visible:ring-1 focus-visible:ring-cacao/40"
        style={{ height, touchAction: 'pan-y' }}
      >
        {/* disc of the chosen flavour */}
        <AnimatePresence initial={false}>
          <motion.div
            key={f.id}
            className={`${dark ? 'surface-dark' : 'surface-light'} absolute left-1/2 rounded-full`}
            style={{ width: disc, height: disc, top: discTop, marginLeft: -disc / 2, backgroundColor: f.color }}
            initial={reduce ? false : { scale: 0.55, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <motion.div
              className="mx-auto flex h-full max-w-[74%] flex-col items-center text-center"
              style={{ paddingTop: textTop }}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: reduce ? 0 : 0.25 }}
            >
              <p className="text-[10.5px] tracking-[0.16em] text-[var(--fg-soft)] uppercase">{f.italian}</p>
              <h3 className="t-display mt-1.5 text-[clamp(1.45rem,1.1rem+0.9vw,1.9rem)] leading-[1.05]">{f.name}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.5] text-[var(--fg-soft)]">{f.description}</p>
              <button
                type="button"
                className="group mt-3.5 inline-flex items-center gap-2.5 text-[11px] tracking-[0.14em] uppercase disabled:opacity-50"
                aria-pressed={inKit}
                disabled={full}
                onClick={() => onToggle(f)}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition-colors group-hover:bg-[var(--fg)] group-hover:text-[var(--btn-fg)]">
                  {inKit ? <Check aria-hidden className="h-4 w-4" /> : <Plus aria-hidden className="h-4 w-4" />}
                </span>
                {inKit ? 'En tu kit' : 'Agregar al kit'}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* the shelf: only the scoops themselves take clicks, so the disc's button stays reachable */}
        <ul className="pointer-events-none absolute inset-0">
          {FLAVORS.map((fl, i) => {
            const d = offsets[i];
            const on = d === 0;
            const picked = kit.some((s) => s.id === fl.id);
            return (
              <motion.li
                key={fl.id}
                className="absolute left-1/2"
                style={{
                  top: lineY,
                  width: img,
                  height: img,
                  marginLeft: -img * SCOOP_X,
                  marginTop: -img * SCOOP_Y,
                  transformOrigin: `${SCOOP_X * 100}% ${SCOOP_Y * 100}%`,
                  zIndex: on ? 3 : 1,
                }}
                initial={false}
                animate={{ x: d * slot, scale: on ? ACTIVE : 1, opacity: Math.abs(d) > 3 ? 0 : 1 }}
                transition={reduce || jumped[i] ? { duration: 0 } : { duration: 0.85, ease: EASE }}
              >
                <button
                  type="button"
                  className={`absolute rounded-full ${Math.abs(d) > 3 ? '' : 'pointer-events-auto'}`}
                  style={{
                    left: `${(SCOOP_X - SCOOP_R * 1.15) * 100}%`,
                    top: `${(SCOOP_Y - SCOOP_R * 1.15) * 100}%`,
                    width: `${SCOOP_R * 2.3 * 100}%`,
                    height: `${SCOOP_R * 2.3 * 100}%`,
                  }}
                  aria-label={fl.name}
                  aria-current={on ? 'true' : undefined}
                  tabIndex={-1}
                  onClick={() => setIndex(i)}
                />
                <img
                  src={fl.scoop}
                  alt=""
                  width={900}
                  height={900}
                  loading={Math.abs(d) > 3 ? 'lazy' : 'eager'}
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none h-full w-full select-none"
                />
                {picked && (
                  <span
                    aria-hidden
                    className="absolute flex h-5 w-5 items-center justify-center rounded-full bg-cacao text-panna"
                    style={{ left: `${(SCOOP_X + SCOOP_R * 0.55) * 100}%`, top: `${(SCOOP_Y + SCOOP_R * 0.45) * 100}%` }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </motion.li>
            );
          })}
        </ul>

        {/* arrows */}
        {[-1, 1].map((step) => (
          <button
            key={step}
            type="button"
            aria-label={step < 0 ? 'Sabor anterior' : 'Siguiente sabor'}
            onClick={() => go(step)}
            className="absolute z-[4] flex items-center justify-center rounded-full bg-crema text-cacao shadow-[0_10px_30px_rgba(75,44,26,0.14)] transition-transform duration-300 hover:scale-105"
            style={{
              width: arrow,
              height: arrow,
              top: lineY - arrow / 2 + img * 0.08,
              [step < 0 ? 'left' : 'right']: 'clamp(12px, 4vw, 64px)',
            }}
          >
            {step < 0 ? <ChevronLeft aria-hidden className="h-5 w-5" strokeWidth={1.5} /> : <ChevronRight aria-hidden className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        ))}

        <p className="sr-only" aria-live="polite">
          {f.name}, {index + 1} de {N}
        </p>
      </motion.div>

      <div className="container-x mt-6 flex min-h-[28px] flex-col items-center gap-3 text-center">
        {kit.length > 0 && (
          <button type="button" className="link-line t-subhead text-[12px]" onClick={onOpenKit}>
            Ver mi kit · {kit.length} de {MAX_SAMPLES}
            <ArrowRight aria-hidden />
          </button>
        )}
        {full && <p className="t-small">Tu kit ya tiene {MAX_SAMPLES} sabores. Quita uno para cambiarlo.</p>}
      </div>
    </section>
  );
}
