import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { DrawRule, Reveal } from '../components/motion';
import { PRODUCT_LINES, ROMAN } from '../content';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;
const LINE_PHOTOS = {
  premium: { src: 'linea-premium.webp', alt: 'Gelato de vainilla con semilla de vaina, recién mantecado en su basqueta' },
  comercial: { src: 'linea-comercial.webp', alt: 'Basquetas de helado en la cámara de frío' },
  industrial: { src: 'linea-industrial.webp', alt: 'Cubetas de helado de fresa listas para entrega' },
} as const;
// Lucciano's news: three columns, each a step lower than the last, drifting at their own pace
const STEP = [0, 96, 192];
const DRIFT = [0, -40, -80];

interface ServicesProps {
  onOpenQuote: () => void;
  onOpenKit: () => void;
}

export function Services({ onOpenQuote, onOpenKit }: ServicesProps) {
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const act = (action: string) => (action === 'samples' ? onOpenKit : onOpenQuote);

  return (
    <section id="servicios" className="surface-light relative overflow-hidden border-t border-[var(--hairline)] bg-panna pt-[clamp(96px,9vw,160px)]">
      <div className="container-x">
        <header className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal y={12}>
              <p className="t-label">Nuestros servicios</p>
            </Reveal>
            <Reveal y={24} delay={0.06}>
              <h2 className="t-display t-h2 mt-6">
                Tres líneas,
                <br />
                <em>un mismo estándar</em>
              </h2>
            </Reveal>
            <DrawRule className="mt-8 origin-left" delay={0.2} />
          </div>
          <Reveal className="self-end lg:col-span-5 lg:col-start-8" delay={0.12}>
            <p className="t-body">
              Helado para cada tipo de negocio y presupuesto. Desde la línea más accesible hasta la más exclusiva, todo se elabora en
              nuestra planta con ingredientes reales.
            </p>
          </Reveal>
        </header>

        <div ref={ref} className="mt-[clamp(48px,6vw,88px)] grid border-[var(--hairline)] md:grid-cols-3 md:border-x">
          {PRODUCT_LINES.map((line, i) => (
            <LineColumn key={line.id} index={i} progress={scrollYProgress} animate={wide && !reduce}>
              <article className="flex h-full flex-col">
                <p className="t-label flex items-center gap-3">
                  <span className="t-numeral text-[15px]">{ROMAN[i]}</span>
                  <span aria-hidden className="h-px w-6 bg-[var(--line)]" />
                  {'seal' in line ? line.seal : `Línea ${line.name}`}
                </p>
                <h3 className="t-display mt-5 text-[clamp(2.5rem,1.7rem+2vw,3.6rem)] leading-[0.95]">{line.name}</h3>
                <p className="t-small mt-5 max-w-[38ch]">{line.text}</p>
                <div className="mt-7 aspect-[4/5] overflow-hidden bg-cacao">
                  <img
                    src={`${base}images/fabrica/${LINE_PHOTOS[line.id].src}`}
                    alt={LINE_PHOTOS[line.id].alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out-expo hover:scale-[1.04]"
                  />
                </div>
                <ul className="mt-7 grid gap-2.5">
                  {line.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[14px] leading-snug text-[var(--fg-soft)]">
                      <Check aria-hidden className="mt-[2px] h-[14px] w-[14px] shrink-0 text-[var(--accent-text)]" />
                      {p}
                    </li>
                  ))}
                </ul>
                <button type="button" className="link-line t-subhead mt-8 self-start text-[12px]" onClick={act(line.cta.action)}>
                  {line.cta.label}
                  <ArrowRight aria-hidden />
                </button>
              </article>
            </LineColumn>
          ))}
        </div>

      </div>
    </section>
  );
}

function LineColumn({
  index,
  progress,
  animate,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  animate: boolean;
  children: ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [0, DRIFT[index]]);
  return (
    <div className="border-[var(--hairline)] px-0 pb-[clamp(56px,6vw,96px)] md:px-[clamp(18px,2.2vw,36px)] md:not-first:border-l">
      <Reveal y={48} delay={index * 0.12}>
        <motion.div style={animate ? { y, marginTop: STEP[index] } : undefined} className="pt-10 md:pt-12">
          {children}
        </motion.div>
      </Reveal>
    </div>
  );
}
