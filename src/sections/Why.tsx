import { Compass, HeartHandshake, Milk, ShieldCheck } from 'lucide-react';
import { Item, LineReveal, Reveal, Stagger } from '../components/motion';
import { STORY } from '../content';

const VALUE_ICONS = [Milk, ShieldCheck, HeartHandshake, Compass];

/** What defines us: four short reasons, one card each. */
export function Why() {
  return (
    <section id="por-que" className="surface-light section-y border-t border-[var(--hairline)] bg-panna">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal y={12}>
            <p className="t-label">Lo que nos define</p>
          </Reveal>
          <LineReveal as="h2" lines={['Por qué elegir a Gelatieri']} className="t-h3 mt-4" delay={0.08} />
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STORY.values.map((v, i) => {
            const Icon = VALUE_ICONS[i];
            return (
              <Item key={v.title} lift className="card surface-dark flex flex-col bg-cacao p-7 lg:p-8">
                <Item y={14}>
                  <span className="icon-box">
                    <Icon aria-hidden />
                  </span>
                </Item>
                <Item y={14}>
                  <h3 className="t-subhead mt-7">{v.title}</h3>
                </Item>
                <Item y={14}>
                  <p className="t-small mt-3">{v.text}</p>
                </Item>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
