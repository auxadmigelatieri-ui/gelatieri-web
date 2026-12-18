import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/Logo';
import { CONTACT } from '../content';
import { ACTUALIZACION, APARTADOS, INTRO, type Bloque } from '../data/privacidad';

const home = import.meta.env.BASE_URL;

/** The privacy notice: a quiet reading page in the site's colours, with an index beside the text. */
export function Privacidad() {
  return (
    <>
      <a href="#aviso" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-panna focus:px-4 focus:py-2 focus:text-cacao">
        Ir al contenido
      </a>
      <header className="surface-dark border-b border-[var(--line-soft)] bg-cacao">
        <div className="container-x grid h-[76px] grid-cols-[1fr_auto_1fr] items-center">
          <a href={home} className="link-line t-label justify-self-start text-[11px]">
            <ArrowLeft aria-hidden />
            <span className="hidden sm:inline">Volver al sitio</span>
            <span className="sm:hidden">Volver</span>
          </a>
          <a href={home} aria-label="Gelatieri, ir al inicio">
            <Logo className="h-auto w-[132px] sm:w-[156px]" />
          </a>
          <span />
        </div>
      </header>

      <main id="aviso" className="surface-light bg-panna">
        <div className="container-x pt-[clamp(64px,8vw,120px)] pb-[clamp(72px,9vw,140px)]">
          <div className="max-w-[46rem]">
            <p className="t-label">Legal</p>
            <h1 className="t-display mt-6 text-[clamp(2.6rem,1.8rem+3vw,4.6rem)] leading-[1]">Aviso de privacidad</h1>
            <p className="t-body mt-8 max-w-[62ch]">{INTRO}</p>
            <p className="t-small mt-6 text-[13px]">Última actualización: {ACTUALIZACION}</p>
            <span aria-hidden className="rule mt-10 block w-16" />
          </div>

          <div className="mt-[clamp(48px,6vw,88px)] grid gap-12 lg:grid-cols-12 lg:gap-10">
            <nav aria-label="Contenido del aviso" className="lg:col-span-3">
              <ol className="grid gap-3 border-l border-[var(--hairline)] pl-5 text-[13px] lg:sticky lg:top-10">
                {APARTADOS.map((a, i) => (
                  <li key={a.id}>
                    <a href={`#${a.id}`} className="nav-link text-[var(--fg-soft)] hover:text-[var(--fg)]">
                      <span className="tabular mr-2">{i + 1}.</span>
                      {a.titulo}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="grid gap-[clamp(40px,5vw,64px)] lg:col-span-8 lg:col-start-5">
              {APARTADOS.map((a, i) => (
                <section key={a.id} id={a.id} className="scroll-mt-8 border-t border-[var(--hairline)] pt-8">
                  <h2 className="t-display flex gap-4 text-[clamp(1.5rem,1.25rem+0.8vw,2.05rem)] leading-[1.15] [text-wrap:balance]">
                    <span className="tabular text-[var(--fg-soft)]">{i + 1}.</span>
                    {a.titulo}
                  </h2>
                  <div className="mt-5 grid max-w-[64ch] gap-4">
                    {a.bloques.map((b, k) => (
                      <Parrafo key={k} bloque={b} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="surface-light border-t border-[var(--line-soft)] bg-panna">
        <div className="container-x flex flex-col items-center gap-6 py-12 text-center text-[13px] text-[var(--fg-soft)]">
          <a href={home} aria-label="Gelatieri, ir al inicio">
            <Logo tone="positivo" className="h-auto w-[170px]" />
          </a>
          <p>{CONTACT.addressLines.join(' · ')}</p>
          <p>
            <a className="nav-link" href={`mailto:${CONTACT.emails[0]}`}>
              {CONTACT.emails[0]}
            </a>
            <span aria-hidden className="mx-3">·</span>
            <span className="tabular">{CONTACT.phoneDisplay}</span>
          </p>
          <p className="text-[12px]">© {new Date().getFullYear()} Gelatieri. Hecho en la Ciudad de México.</p>
        </div>
      </footer>
    </>
  );
}

function Parrafo({ bloque }: { bloque: Bloque }) {
  if (typeof bloque === 'string') return <p className="t-body">{bloque}</p>;
  if ('sub' in bloque) return <h3 className="t-subhead mt-3 text-[12px]">{bloque.sub}</h3>;
  return (
    <ul className="grid gap-2.5">
      {bloque.lista.map((item) => (
        <li key={item} className="t-body flex gap-3">
          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--accent-text)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
