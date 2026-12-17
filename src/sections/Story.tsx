import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DrawRule, Reveal } from '../components/motion';
import { ARCHIVE, STORY, whatsappUrl } from '../content';

const base = import.meta.env.BASE_URL;
const tile = (src: string) => `${base}images/fabrica/archivo/${src}.webp`;

/** Babbi: our story told next to an archive strip of factory photos that drift at two speeds. */
export function Story() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const colA = useTransform(scrollYProgress, [0, 1], ['4%', '-16%']);
  const colB = useTransform(scrollYProgress, [0, 1], ['-2%', '-34%']);
  const left = ARCHIVE.filter((_, i) => i % 2 === 0);
  const right = ARCHIVE.filter((_, i) => i % 2 === 1);

  return (
    <section id="historia" className="surface-light relative overflow-hidden bg-panna">
      {/* phones: a single archive strip that slides by */}
      <div aria-hidden className="overflow-hidden pt-[clamp(72px,14vw,112px)] lg:hidden">
        <div className={`flex w-max gap-3 ${reduce ? '' : 'marquee-track marquee-slow'}`}>
          {[...ARCHIVE, ...ARCHIVE].map((a, i) => (
            <img key={i} src={tile(a.src)} alt="" loading="lazy" width={700} height={700} className="h-40 w-40 object-cover sm:h-52 sm:w-52" />
          ))}
        </div>
      </div>

      <div ref={ref} className="container-x grid gap-14 pt-16 pb-[clamp(96px,10vw,160px)] lg:grid-cols-12 lg:gap-10 lg:pt-0 lg:pb-0">
        <div className="relative hidden h-[150vh] overflow-hidden lg:col-span-6 lg:block">
          <div className="grid h-full grid-cols-2 gap-4">
            <motion.ul className="grid content-start gap-4 pt-[12vh]" style={reduce ? undefined : { y: colA }}>
              {left.map((a) => (
                <li key={a.src}>
                  <img src={tile(a.src)} alt={a.alt} loading="lazy" width={700} height={700} className="aspect-square w-full object-cover" />
                </li>
              ))}
            </motion.ul>
            <motion.ul className="grid content-start gap-4 pt-[34vh]" style={reduce ? undefined : { y: colB }}>
              {right.map((a) => (
                <li key={a.src}>
                  <img src={tile(a.src)} alt={a.alt} loading="lazy" width={700} height={700} className="aspect-square w-full object-cover" />
                </li>
              ))}
            </motion.ul>
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-panna to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-panna to-transparent" />
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-[18vh] lg:py-[18vh]">
            <Reveal y={12}>
              <p className="t-label">Nuestra historia</p>
            </Reveal>
            <Reveal y={24} delay={0.06}>
              <h2 className="t-display t-h2 mt-6">
                Una historia <em>dulce</em>
                <br />
                desde 2006
              </h2>
            </Reveal>
            <DrawRule className="mt-8 origin-left" delay={0.2} />
            <Reveal delay={0.12}>
              <p className="t-lead mt-8">{STORY.statement}</p>
            </Reveal>
            {STORY.body.map((p, i) => (
              <Reveal key={i} delay={0.18}>
                <p className="t-body mt-6 max-w-[52ch]">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <a
                className="link-line t-subhead mt-10 text-[12px]"
                href={whatsappUrl('Hola, me gustaría agendar una visita a la fábrica de Gelatieri.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitar la fábrica
                <ArrowRight aria-hidden />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
