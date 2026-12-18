import { PhotoBackdrop } from '../components/PhotoBackdrop';
import { SectionHeading } from '../components/SectionHeading';
import { Counter, Frame, Item, Stagger } from '../components/motion';
import { STORY } from '../content';

export function Clients() {
  return (
    <section id="clientes" className="surface-dark relative overflow-hidden bg-panna">
      <PhotoBackdrop src="clientes-1800.webp" veil={0.68} />
      <div className="container-x section-y relative">
        <SectionHeading
          numeral="IV"
          label="Clientes"
          title={['Cocinas que sirven', 'nuestro helado']}
          lead="Surtimos a restaurantes, hoteles, cafeterías y cadenas, y producimos para marcas que venden con su propia etiqueta."
        />

        <Frame className="mt-[clamp(64px,8vw,104px)] p-[26px] sm:p-[34px]">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4" stagger={0.12}>
            {STORY.stats.map((s, i) => (
              <Item
                key={s.label}
                className={`flex flex-col items-center gap-5 border-[var(--line-soft)] px-3 py-10 text-center lg:py-14 ${
                  i % 2 ? 'border-l' : ''
                } ${i > 1 ? 'max-lg:border-t' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <Counter
                  value={s.value}
                  prefix={'prefix' in s ? s.prefix : ''}
                  suffix={'suffix' in s ? s.suffix : ''}
                  className="tabular font-display text-[clamp(1.75rem,0.9rem+3.1vw,4rem)] leading-none font-semibold whitespace-nowrap text-panna"
                />
                <span aria-hidden className="h-px w-8 bg-[var(--line)]" />
                <span className="t-label max-w-[20ch] text-[12.5px] leading-snug text-panna">{s.label}</span>
              </Item>
            ))}
          </Stagger>
        </Frame>
      </div>
    </section>
  );
}
