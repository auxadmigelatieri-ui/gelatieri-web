import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { DrawRule, Item, Reveal, Stagger } from '../components/motion';
import { PRODUCT_LINES, ROMAN, SERVICES, whatsappUrl } from '../content';
import { useMediaQuery } from '../lib/useMediaQuery';

const base = import.meta.env.BASE_URL;
const LINE_PHOTOS = {
  premium: { src: 'vainilla-1200.webp', alt: 'Vainilla en vaina sobre el gelato de la línea Premium' },
  comercial: { src: 'textura-cafe.webp', alt: 'Charola de gelato con variegato de chocolate' },
  industrial: { src: 'camara-1800.webp', alt: 'Charolas de helado en la cámara de frío de la planta' },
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
    <section id="servicios" className="surface-light relative overflow-hidden bg-crema pt-[clamp(96px,9vw,160px)]">
      {/* marquee title, like the NEWS! band */}
      <div aria-hidden className="overflow-hidden border-y border-[var(--hairline)] py-4">
        <div className={`flex w-max ${reduce ? '' : 'marquee-track'}`}>
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0 items-center">
              {['Premium', 'Comercial', 'Industrial', 'Maquila', 'Suministro'].map((w, i) => (
                <span key={w} className="t-display flex items-center text-[clamp(2.2rem,1.4rem+2.6vw,4rem)] whitespace-nowrap">
                  <span className="px-8">{i % 2 ? <em>{w}</em> : w}</span>
                  <span className="h-[7px] w-[7px] rotate-45 bg-miele" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="container-x">
        <header className="grid gap-8 pt-[clamp(56px,6vw,96px)] lg:grid-cols-12">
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

        <Stagger className="grid gap-px border-t border-[var(--hairline)] lg:grid-cols-2" stagger={0.15}>
          {SERVICES.map((s) => (
            <Item key={s.id} className="py-[clamp(48px,5vw,72px)] lg:px-[clamp(0px,2vw,40px)] lg:first:pl-0 lg:last:border-l lg:last:border-[var(--hairline)]">
              <p className="t-label">{s.label}</p>
              <h3 className="t-display mt-4 text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)] leading-[1.05]">{s.title}</h3>
              <p className="t-body mt-5 max-w-[52ch]">{s.text}</p>
              <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {s.points.map(([term, desc]) => (
                  <div key={term}>
                    <dt className="text-[14px] font-semibold">{term}</dt>
                    <dd className="t-small mt-0.5 text-[13.5px]">{desc}</dd>
                  </div>
                ))}
              </dl>
              {s.cta === 'samples' ? (
                <button type="button" className="btn btn-line mt-10" onClick={onOpenKit}>
                  Pedir kit de muestras
                  <ArrowRight aria-hidden />
                </button>
              ) : (
                <button type="button" className="btn btn-solid mt-10" onClick={onOpenQuote}>
                  Cotizar maquila
                  <ArrowRight aria-hidden />
                </button>
              )}
            </Item>
          ))}
        </Stagger>

        <Reveal className="border-t border-[var(--hairline)] py-10" y={16}>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="t-small max-w-[70ch]">
              Dos plantas con capacidad conjunta de más de 100,000 litros al mes, control de calidad por lote y cadena de frío supervisada.
            </p>
            <a
              className="link-line t-subhead shrink-0 text-[12px]"
              href={whatsappUrl('Hola, me gustaría agendar una visita a la fábrica de Gelatieri.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar visita a la fábrica
              <ArrowRight aria-hidden />
            </a>
          </div>
        </Reveal>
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
