import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Award, Truck } from 'lucide-react';
import { DrawRule, Frame, LineReveal, Reveal } from './motion';
import { FactoryVideo } from './FactoryVideo';
import { HERO } from '../content';
import { useMediaQuery } from '../lib/useMediaQuery';

interface HeroProps {
  play: boolean;
  onOpenQuote: () => void;
  onOpenKit: () => void;
}

const base = import.meta.env.BASE_URL;
const CARD_ICONS = [Award, Truck];

export function Hero({ play, onOpenQuote, onOpenKit }: HeroProps) {
  const reduce = useReducedMotion();
  // The factory video is vertical: it fills a phone, but a wide screen gets the 6000 px photo instead.
  const wide = useMediaQuery('(min-width: 1024px)');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const fade = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0, 0]);

  return (
    <section ref={ref} id="inicio" className="surface-dark relative flex min-h-[100svh] items-end overflow-hidden bg-cacao-deep lg:items-center">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: mediaY }}>
        {wide ? (
          <div className="hero-photo absolute inset-y-0 right-0 w-[75%] overflow-hidden">
            <img
              src={`${base}images/fabrica/maquina-2200.webp`}
              srcSet={`${base}images/fabrica/maquina-1200.webp 1200w, ${base}images/fabrica/maquina-2200.webp 2200w`}
              sizes="75vw"
              alt="Gelato saliendo de la mantecadora en la fábrica de Gelatieri"
              fetchPriority="high"
              className={`h-full w-full object-cover object-[15%_62%] ${reduce ? '' : 'hero-drift'}`}
            />
          </div>
        ) : (
          <div className="hero-video absolute inset-x-0 top-0 h-[74svh]">
            <FactoryVideo />
          </div>
        )}
      </motion.div>
      <div aria-hidden className="hero-veil absolute inset-0" />

      <Frame
        play={play}
        delay={0.15}
        className="pointer-events-none absolute inset-x-[clamp(12px,2.4vw,32px)] bottom-[clamp(12px,2.4vw,32px)] top-[92px] z-[1]"
      />

      <div className="container-x relative z-10 pt-[46svh] pb-[64px] lg:pt-[150px] lg:pb-[110px]">
        <motion.div style={reduce || !wide ? undefined : { y: textY, opacity: fade }} className="px-3 lg:max-w-[56%] lg:px-0">
          <LineReveal
            as="h1"
            play={play}
            delay={0.12}
            lines={['La fábrica', 'del helado']}
            className="t-display text-[clamp(2.5rem,0.9rem+4.4vw,5.4rem)]"
          />
          <Reveal play={play} delay={0.42} y={16}>
            <p className="t-quote mt-5 text-[clamp(1.35rem,1rem+1.2vw,2rem)] text-miele">{HERO.tagline}</p>
          </Reveal>
          <DrawRule play={play} delay={0.5} className="mt-8 origin-left" />
          <Reveal play={play} delay={0.55} className="mt-8 max-w-[46ch]">
            <p className="t-body text-panna">{HERO.text}</p>
          </Reveal>
          <Reveal play={play} delay={0.75} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button type="button" className="btn btn-solid" onClick={onOpenQuote}>
              Solicitar cotización
              <ArrowRight aria-hidden />
            </button>
            <button type="button" className="btn btn-line" onClick={onOpenKit}>
              Pedir muestras sin costo
            </button>
          </Reveal>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-3 px-3 lg:absolute lg:right-[clamp(20px,4vw,48px)] lg:bottom-[84px] lg:mt-0 lg:flex lg:gap-4 lg:px-0">
          {HERO.cards.map((c, i) => {
            const Icon = CARD_ICONS[i];
            return (
              <Reveal key={c.title} play={play} delay={1 + i * 0.15} y={24} className="lg:w-[226px]">
                <div className={`surface-light card-featured card h-full p-5 ${reduce ? '' : i === 0 ? 'float-lg' : 'float-lg-alt'}`}>
                  <p className="t-label flex items-center gap-2 text-[10.5px]">
                    <Icon aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    {c.label}
                  </p>
                  <p className="mt-3 font-display text-[clamp(1.2rem,1.05rem+0.6vw,1.6rem)] leading-tight font-semibold tracking-[0.06em] uppercase">
                    {c.title}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-[var(--fg-soft)]">{c.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
