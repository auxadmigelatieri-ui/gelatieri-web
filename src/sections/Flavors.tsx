import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { DrawRule, EASE, Reveal } from '../components/motion';
import { FLAVORS, MAX_SAMPLES } from '../data/flavors';
import type { Flavor, SampleItem } from '../types';

const brush = `url(${import.meta.env.BASE_URL}images/sabores/brocha.webp)`;

interface FlavorsProps {
  kit: SampleItem[];
  onToggle: (f: Flavor) => void;
  onOpenKit: () => void;
}

/** Lucciano's flavour shelf: choose a scoop, it lands on a brushstroke of its own colour. */
export function Flavors({ kit, onToggle, onOpenKit }: FlavorsProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const f = FLAVORS[index];
  const inKit = kit.some((s) => s.id === f.id);
  const full = !inKit && kit.length >= MAX_SAMPLES;

  const select = (i: number, focus = false) => {
    const n = (i + FLAVORS.length) % FLAVORS.length;
    setIndex(n);
    const btn = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[n];
    btn?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    if (focus) btn?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      select(index + 1, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      select(index - 1, true);
    }
  };

  return (
    <section id="sabores" className="surface-light relative overflow-hidden bg-crema section-y">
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
                <em>pruébalo en tu cocina</em>
              </h2>
            </Reveal>
            <DrawRule className="mt-8 origin-left" delay={0.2} />
          </div>
          <Reveal className="self-end lg:col-span-5 lg:col-start-8" delay={0.12}>
            <p className="t-body">
              Más de 35 sabores en catálogo. Aquí tienes algunos; agrega hasta {MAX_SAMPLES} a tu kit y te enviamos las muestras sin
              costo.
            </p>
          </Reveal>
        </header>

        {/* stage */}
        <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="relative order-1 aspect-[5/4] lg:order-2 lg:col-span-7" aria-hidden>
            <AnimatePresence initial={false}>
              <motion.div
                key={`brush-${f.id}`}
                className="brush absolute top-1/2 left-1/2 aspect-[8/3] w-[112%] -translate-x-1/2 -translate-y-1/2 -rotate-[8deg]"
                style={{ '--brush': brush, backgroundColor: f.color } as CSSProperties}
                initial={reduce ? false : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
              />
            </AnimatePresence>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`scoop-${f.id}`}
                className="absolute top-1/2 left-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2"
                initial={reduce ? false : { opacity: 0, y: -70, scale: 0.86, rotate: -6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, y: 40, scale: 0.92, transition: { duration: 0.35, ease: EASE } }}
                transition={{ duration: 0.9, ease: EASE, delay: reduce ? 0 : 0.25 }}
              >
                <img src={f.scoop} alt="" width={640} height={640} className="scoop-float w-full" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-5" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={f.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <p className="t-quote text-[18px] text-[var(--fg-soft)]">{f.italian}</p>
                <h3 className="t-display mt-2 text-[clamp(2.8rem,1.8rem+3.4vw,5rem)] leading-[0.98]">{f.name}</h3>
                <p className="t-body mt-6 max-w-[42ch]">{f.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {f.notes.map((n) => (
                    <li key={n} className="border border-[var(--hairline)] px-3 py-1.5 text-[12px] tracking-[0.08em] text-[var(--fg-soft)] uppercase">
                      {n}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className={`btn ${inKit ? 'btn-line' : 'btn-solid'}`}
                aria-pressed={inKit}
                disabled={full}
                onClick={() => onToggle(f)}
              >
                {inKit ? <Check aria-hidden /> : <Plus aria-hidden />}
                {inKit ? 'En tu kit' : 'Agregar al kit'}
              </button>
              {kit.length > 0 && (
                <button type="button" className="link-line t-subhead text-[12px]" onClick={onOpenKit}>
                  Ver mi kit · {kit.length} de {MAX_SAMPLES}
                  <ArrowRight aria-hidden />
                </button>
              )}
            </div>
            {full && <p className="t-small mt-4">Tu kit ya tiene {MAX_SAMPLES} sabores. Quita uno para cambiarlo.</p>}
          </div>
        </div>

        {/* shelf of scoops */}
        <div className="mt-[clamp(40px,5vw,72px)] flex items-center gap-3 border-t border-[var(--hairline)] pt-8">
          <button type="button" className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[var(--hairline)] transition-colors hover:border-cacao sm:flex" aria-label="Sabor anterior" onClick={() => select(index - 1)}>
            <ArrowLeft aria-hidden className="h-4 w-4" />
          </button>
          <div
            ref={listRef}
            role="radiogroup"
            aria-label="Sabores"
            onKeyDown={onKey}
            className="no-scrollbar flex flex-1 snap-x gap-1 overflow-x-auto scroll-smooth py-2"
          >
            {FLAVORS.map((fl, i) => {
              const on = i === index;
              const picked = kit.some((s) => s.id === fl.id);
              return (
                <button
                  key={fl.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className="group flex w-[112px] shrink-0 snap-center flex-col items-center gap-2 px-1 pb-1 sm:w-[128px]"
                >
                  <span className="relative block w-[84px] sm:w-[96px]">
                    <img
                      src={fl.scoopSmall}
                      alt=""
                      width={240}
                      height={240}
                      loading="lazy"
                      className={`w-full transition-transform duration-700 ease-out-expo ${on ? 'scale-110' : 'scale-90 opacity-80 group-hover:-translate-y-1.5 group-hover:scale-100 group-hover:opacity-100'}`}
                    />
                    {picked && (
                      <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center bg-cacao text-panna">
                        <Check aria-hidden className="h-3 w-3" />
                      </span>
                    )}
                  </span>
                  <span className={`relative text-center text-[11.5px] leading-tight tracking-[0.08em] uppercase ${on ? 'text-cacao' : 'text-[var(--fg-soft)]'}`}>
                    {fl.name}
                    <span aria-hidden className={`absolute -bottom-1.5 left-1/2 h-px w-6 -translate-x-1/2 bg-miele transition-transform duration-500 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[var(--hairline)] transition-colors hover:border-cacao sm:flex" aria-label="Siguiente sabor" onClick={() => select(index + 1)}>
            <ArrowRight aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
