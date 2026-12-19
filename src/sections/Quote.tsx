import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EASE, Frame, Reveal } from '../components/motion';
import { whatsappUrl } from '../content';
import { PrivacyNote } from '../components/PrivacyNote';
import { LITER_TUB_EXTRA, MIN_LITERS, pricePerLiter, type LineId } from '../data/precios';

const BUSINESS = [
  { id: 'restaurante', label: 'Restaurante u hotel' },
  { id: 'cafeteria', label: 'Cafetería o bistró' },
  { id: 'marca_propia', label: 'Marca propia' },
  { id: 'retail', label: 'Tienda o retail' },
] as const;

const LINES: readonly { id: LineId; label: string; note: string }[] = [
  { id: 'industrial', label: 'Industrial', note: 'Alto volumen, precio competitivo' },
  { id: 'comercial', label: 'Comercial', note: 'Equilibrio entre calidad y costo' },
  { id: 'premium', label: 'Premium', note: 'Ingredientes importados de Italia' },
];

interface Pack {
  id: string;
  label: string;
  note: string;
  liters: number;
  one: string;
  many: string;
  lines: readonly LineId[];
}

// Premium and Comercial come in litres, 4 L buckets and 4.5 L vasquetas; Industrial only in 10 L buckets.
const PACKS: readonly Pack[] = [
  { id: 'litro', label: 'Litro', note: 'Para llevar', liters: 1, one: 'litro', many: 'litros', lines: ['premium', 'comercial'] },
  { id: 'cubeta_4l', label: 'Cubeta 4 L', note: 'Para restaurante', liters: 4, one: 'cubeta de 4 L', many: 'cubetas de 4 L', lines: ['premium', 'comercial'] },
  { id: 'vasqueta', label: 'Vasqueta 4.5 L', note: 'Para vitrina', liters: 4.5, one: 'vasqueta de 4.5 L', many: 'vasquetas de 4.5 L', lines: ['premium', 'comercial'] },
  { id: 'cubeta_10l', label: 'Cubeta 10 L', note: 'Para alto volumen', liters: 10, one: 'cubeta de 10 L', many: 'cubetas de 10 L', lines: ['industrial'] },
];

// The volume slider runs on a log scale so 50–500 L (most restaurants) gets as much room as 1,000–10,000 L.
const SLIDER_MIN = 50;
const SLIDER_MAX = 12000;
const TYPED_MAX = 100000;
const LOG_SPAN = Math.log(SLIDER_MAX / SLIDER_MIN);
const toPos = (v: number) => Math.round((Math.log(Math.min(Math.max(v, SLIDER_MIN), SLIDER_MAX) / SLIDER_MIN) / LOG_SPAN) * 1000);
function fromPos(pos: number) {
  const raw = SLIDER_MIN * Math.exp((pos / 1000) * LOG_SPAN);
  const step = raw < 200 ? 5 : raw < 1000 ? 10 : raw < 5000 ? 50 : 100;
  return Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, Math.round(raw / step) * step));
}
const TICKS = [
  { v: 50, label: '50 L', phone: true },
  { v: 500, label: '500', phone: false },
  { v: 1000, label: '1,000', phone: true },
  { v: 5000, label: '5,000', phone: false },
  { v: SLIDER_MAX, label: '12,000 L', phone: true },
];

const fmt = (n: number) => Math.round(n).toLocaleString('es-MX');

function Tween({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = fmt(value);
      return;
    }
    const c = animate(prev.current, value, { duration: 0.9, ease: EASE, onUpdate: (n) => (el.textContent = fmt(n)) });
    prev.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return (
    <span ref={ref} className={className}>
      {fmt(value)}
    </span>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-[var(--hairline)] pt-8 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="mb-6 flex items-baseline gap-4">
        <span className="t-quote text-[22px] text-cacao">{n}</span>
        <span className="t-subhead text-[12px]">{title}</span>
      </p>
      {children}
    </fieldset>
  );
}

export function Quote() {
  const [business, setBusiness] = useState<string>('restaurante');
  const [line, setLine] = useState<LineId>('comercial');
  const [pack, setPack] = useState<string>('cubeta_4l');
  const [volume, setVolume] = useState(120);
  const [typed, setTyped] = useState<string | null>(null);
  const [custom, setCustom] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const L = LINES.find((l) => l.id === line)!;
  const packs = PACKS.filter((p) => p.lines.includes(line));
  const P = packs.find((p) => p.id === pack) ?? packs.find((p) => p.id === 'cubeta_4l') ?? packs[0];
  // Industrial starts at 1,000 L: below that the calculator holds at the minimum
  const liters = Math.max(volume, MIN_LITERS[line]);
  const perLiter = pricePerLiter(line, liters) + (P.id === 'litro' ? LITER_TUB_EXTRA : 0);
  const units = Math.max(1, Math.round(liters / P.liters));
  const unitPrice = Math.round(perLiter * P.liters);
  const monthly = units * unitPrice;
  const pos = toPos(liters);
  // private label and custom flavours depend on the recipe: no list price, the team quotes them
  const ownBrand = business === 'marca_propia';
  const needsQuote = ownBrand || custom;

  const onTyped = (value: string) => {
    setTyped(value);
    const n = Number(value.replace(/\D/g, ''));
    if (n >= SLIDER_MIN) setVolume(Math.min(n, TYPED_MAX));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const b = BUSINESS.find((x) => x.id === business)!;
    const text = [
      'Cotización Gelatieri',
      '',
      `Cliente: ${name}`,
      `Contacto: ${phone}${email ? ` · ${email}` : ''}`,
      `Tipo de negocio: ${b.label}`,
      `Línea: ${L.label}`,
      `Presentación: ${P.label}`,
      `Volumen mensual: ${fmt(liters)} L`,
      `Sabor a la medida: ${custom ? 'Sí' : 'No'}`,
      needsQuote
        ? 'Quiero que me coticen.'
        : `Estimado: $${fmt(perLiter)} por litro · $${fmt(unitPrice)} por ${P.one} · aprox. $${fmt(monthly)} al mes`,
    ].join('\n');
    window.open(whatsappUrl(text), '_blank', 'noopener');
    setSent(true);
  };

  return (
    <section id="cotizador" className="surface-light section-y bg-panna">
      <div className="container-x">
        <SectionHeading
          numeral="V"
          label="Cotizador"
          title={['Calcula', 'tu pedido']}
          lead="Elige el tipo de negocio, la línea y el volumen. Te mostramos un estimado directo de fábrica, sin intermediarios."
        />

        <div className="mt-[clamp(64px,8vw,112px)] grid items-start gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-[clamp(40px,5vw,88px)]">
          <Reveal className="card grid gap-10 p-[clamp(24px,3.4vw,48px)]">
            <Step n="i" title="Tipo de negocio">
              <div className="grid grid-cols-2 gap-2.5">
                {BUSINESS.map((b) => (
                  <button key={b.id} type="button" className="choice" aria-pressed={business === b.id} onClick={() => setBusiness(b.id)}>
                    <span className="text-[14px] font-medium">{b.label}</span>
                  </button>
                ))}
              </div>
            </Step>

            <Step n="ii" title="Línea de helado">
              <div className="grid gap-2.5 sm:grid-cols-3">
                {LINES.map((l) => (
                  <button key={l.id} type="button" className="choice" aria-pressed={line === l.id} onClick={() => setLine(l.id)}>
                    <span className="t-subhead text-[12px]">{l.label}</span>
                    <span className="text-[13px] opacity-75">{l.note}</span>
                  </button>
                ))}
              </div>
            </Step>

            <Step n="iii" title="Presentación">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {packs.map((p) => (
                  <button key={p.id} type="button" className="choice" aria-pressed={P.id === p.id} onClick={() => setPack(p.id)}>
                    <span className="text-[14px] font-medium">{p.label}</span>
                    <span className="text-[12px] opacity-75">{p.note}</span>
                  </button>
                ))}
              </div>
            </Step>

            <Step n="iv" title="Volumen mensual">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="volumen" className="t-small">
                  Litros al mes
                </label>
                <p className="flex items-baseline gap-2 font-display text-[34px] leading-none font-medium">
                  <input
                    id="volumen"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={typed ?? fmt(liters)}
                    onChange={(e) => onTyped(e.target.value)}
                    onFocus={(e) => e.target.select()}
                    onBlur={() => setTyped(null)}
                    className="tabular w-[6.2ch] border-b border-[var(--hairline)] bg-transparent text-right focus:border-[var(--line)]"
                  />
                  <span className="text-[18px]">L</span>
                </p>
              </div>
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                value={pos}
                onChange={(e) => {
                  setTyped(null);
                  setVolume(fromPos(Number(e.target.value)));
                }}
                aria-label="Ajustar litros al mes"
                aria-valuetext={`${fmt(liters)} litros al mes`}
                className="range mt-5"
                style={{ ['--fill' as string]: `${pos / 10}%` }}
              />
              <div aria-hidden className="t-label relative mt-3 h-4 text-[10px] text-[var(--fg-soft)]">
                {TICKS.map((t, i) => (
                  <span
                    key={t.v}
                    className={`absolute top-0 whitespace-nowrap ${t.phone ? '' : 'hidden sm:block'}`}
                    style={{
                      left: `${toPos(t.v) / 10}%`,
                      transform: i === 0 ? 'none' : i === TICKS.length - 1 ? 'translateX(-100%)' : 'translateX(-50%)',
                    }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
              {line === 'industrial' && <p className="t-small mt-5 text-[13px]">La línea Industrial se surte desde 1,000 L al mes.</p>}
              <label className="mt-8 flex cursor-pointer items-start gap-4">
                <input type="checkbox" checked={custom} onChange={(e) => setCustom(e.target.checked)} className="mt-1 h-4 w-4 accent-cacao" />
                <span className="t-small">
                  <strong className="font-semibold text-cacao">Sabor a la medida.</strong> Incluye sesiones de prueba y desarrollo en la fábrica.
                </span>
              </label>
            </Step>
          </Reveal>

          <Reveal delay={0.15} className="lg:sticky lg:top-28">
            <div className="surface-dark bg-cacao">
              <Frame inset={10} className="p-[clamp(28px,3.6vw,48px)]">
                <p className="t-label">Tu estimado</p>
                {needsQuote ? (
                  <>
                    <p className="mt-6 font-display text-[clamp(2.3rem,1.8rem+1.8vw,3.4rem)] leading-[1.02] font-medium text-panna">
                      Cotización a tu medida
                    </p>
                    <p className="mt-8 border-t border-[var(--hairline)] pt-7 text-[14px] leading-relaxed text-panna-soft">
                      {ownBrand
                        ? 'El precio de tu marca propia depende de los sabores que elijas.'
                        : 'El precio de un sabor a la medida depende de su receta.'}{' '}
                      Déjanos tus datos y te contactamos para cotizar.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-[clamp(3rem,2.2rem+2.6vw,4.6rem)] leading-none font-medium text-panna">
                      $<Tween value={unitPrice} className="tabular" />
                      <span className="font-sans text-[13px] font-normal tracking-normal text-panna-soft">MXN por {P.one}</span>
                    </p>
                    <dl className="mt-8 grid gap-3.5 border-t border-[var(--hairline)] pt-7 text-[14px]">
                      {P.liters !== 1 && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-panna-soft">Precio por litro</dt>
                          <dd className="tabular">
                            $<Tween value={perLiter} />
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between gap-4">
                        <dt className="text-panna-soft">Al mes</dt>
                        <dd className="tabular text-right">
                          ~<Tween value={units} /> {units === 1 ? P.one : P.many}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-t border-[var(--hairline)] pt-3.5">
                        <dt className="text-panna-soft">Total mensual aprox.</dt>
                        <dd className="tabular font-semibold">
                          $<Tween value={monthly} />
                        </dd>
                      </div>
                    </dl>
                  </>
                )}

                <form onSubmit={submit} className="mt-10 grid gap-6">
                  <label className="field">
                    <span>Nombre o negocio</span>
                    <input className="input" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="organization" />
                  </label>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="field">
                      <span>WhatsApp</span>
                      <input className="input" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
                    </label>
                    <label className="field">
                      <span>Correo</span>
                      <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                    </label>
                  </div>
                  <button type="submit" className="btn btn-solid mt-2 w-full">
                    {sent ? <Check aria-hidden /> : null}
                    {sent ? 'Cotización enviada' : needsQuote ? 'Pedir cotización por WhatsApp' : 'Enviar cotización por WhatsApp'}
                    {sent ? null : <ArrowRight aria-hidden />}
                  </button>
                  {!needsQuote && (
                    <p className="text-center text-[12px] leading-relaxed text-panna-soft">
                      Precio de referencia según el volumen mensual de cada línea.
                    </p>
                  )}
                  <PrivacyNote className={`text-center ${needsQuote ? '' : '-mt-3'}`} />
                </form>
              </Frame>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
