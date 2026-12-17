import { ArrowRight, Check, Plus } from 'lucide-react';
import { Lamina } from '../components/Lamina';
import { SectionHeading } from '../components/SectionHeading';
import { Item, Reveal, Stagger } from '../components/motion';
import { FLAVORS, MAX_SAMPLES } from '../data/flavors';
import { whatsappUrl } from '../content';
import type { Flavor, SampleItem } from '../types';

const LAMINA_ALT: Record<string, string> = {
  pistache: 'una rama de pistache',
  vainilla: 'la planta de vainilla',
  cacao: 'una rama de cacao con sus frutos',
  fresa: 'una planta de fresa',
  limon: 'una rama de limonero',
  avellana: 'una rama de avellano',
};

interface FlavorsProps {
  kit: SampleItem[];
  onToggle: (flavor: Flavor) => void;
  onOpenKit: () => void;
}

export function Flavors({ kit, onToggle, onOpenKit }: FlavorsProps) {
  return (
    <section id="sabores" className="surface-light section-y bg-panna">
      <div className="container-x">
        <SectionHeading
          numeral="III"
          label="Sabores"
          title={['Los más', 'pedidos']}
          lead={`Elige hasta ${MAX_SAMPLES} y te enviamos un kit de muestras sin costo. Tenemos más de 35 sabores y desarrollamos recetas a la medida.`}
        />

        <Stagger className="mt-[clamp(64px,8vw,104px)] grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6" stagger={0.1}>
          {FLAVORS.map((f) => {
            const inKit = kit.some((s) => s.id === f.id);
            return (
              <Item key={f.id} lift className="card group flex flex-col p-4 sm:p-6 lg:p-8">
                <div className="relative aspect-[5/6]">
                  <Lamina
                    name={f.lamina}
                    alt={`Grabado antiguo de ${LAMINA_ALT[f.lamina]}`}
                    className="absolute inset-0 transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex flex-col items-start gap-4 border-t border-[var(--hairline)] pt-6 sm:flex-row sm:items-center sm:gap-5">
                  <span
                    className="block h-[60px] w-[60px] shrink-0 overflow-hidden rounded-full border-2 p-[3px] sm:h-[76px] sm:w-[76px]"
                    style={{ borderColor: f.dot }}
                  >
                    <img
                      src={f.image}
                      alt={`Textura del gelato de ${f.name.toLowerCase()}`}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </span>
                  <div>
                    <h3 className="t-h3 text-[clamp(1.05rem,0.9rem+0.7vw,1.5rem)]">{f.name}</h3>
                    <p className="t-quote mt-1 text-[16px] text-[var(--fg-soft)]">{f.italian}</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-pressed={inKit}
                  onClick={() => onToggle(f)}
                  className={`mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 border px-2 text-[11.5px] font-semibold tracking-[0.14em] uppercase transition-colors duration-500 ${
                    inKit
                      ? 'border-[var(--btn-bg)] bg-[var(--btn-bg)] text-[var(--btn-fg)]'
                      : 'border-[var(--card-border)] text-[var(--fg)] hover:border-miele'
                  }`}
                >
                  {inKit ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Plus aria-hidden className="h-3.5 w-3.5" />}
                  {inKit ? 'En tu kit' : 'Agregar'}
                </button>
              </Item>
            );
          })}
        </Stagger>

        <Reveal className="mt-[clamp(56px,6vw,88px)]">
          <div className="card flex flex-col items-center justify-between gap-6 p-7 text-center md:flex-row md:p-8 md:text-left">
            <div>
              <p className="t-label">
                Tu kit · <span className="t-numeral text-[18px] tracking-normal">{kit.length}</span> de {MAX_SAMPLES} sabores
              </p>
              <p className="t-small mt-2">¿Buscas un sabor especial? Tenemos más de 35 y desarrollamos recetas exclusivas.</p>
            </div>
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
              <a
                className="link-line t-subhead text-[12px]"
                href={whatsappUrl('Hola, me gustaría recibir el catálogo completo de sabores de Gelatieri.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Catálogo completo
                <ArrowRight aria-hidden />
              </a>
              <button type="button" className="btn btn-solid" onClick={onOpenKit}>
                Revisar y enviar mi kit
                <ArrowRight aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
