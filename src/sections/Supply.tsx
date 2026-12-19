import { ArrowRight } from 'lucide-react';
import { Item, Reveal, Stagger } from '../components/motion';
import { SERVICES, whatsappUrl } from '../content';

interface SupplyProps {
  onOpenQuote: () => void;
  onOpenKit: () => void;
}

/** Supply and private label, after the flavours: how a business works with the factory. */
export function Supply({ onOpenQuote, onOpenKit }: SupplyProps) {
  return (
    <section id="suministro" aria-label="Suministro y maquila" className="surface-light relative border-t border-[var(--hairline)] bg-panna pt-[clamp(24px,3vw,48px)]">
      <div className="container-x">
        <Stagger className="grid gap-px lg:grid-cols-2" stagger={0.15}>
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
