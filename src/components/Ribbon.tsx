import { useReducedMotion } from 'motion/react';

function Words({ items, hidden }: { items: readonly string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="t-quote flex items-center text-[clamp(1.2rem,1rem+0.7vw,1.6rem)] whitespace-nowrap text-panna">
          <span className="px-7 sm:px-10">{t}</span>
          <span aria-hidden className="h-[5px] w-[5px] rotate-45 bg-miele" />
        </li>
      ))}
    </ul>
  );
}

/** Slow band of short facts between the hero and the first section. */
export function Ribbon({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="surface-dark marquee overflow-hidden border-y border-[var(--line-soft)] bg-cacao-deep py-5">
      {reduce ? (
        <p className="container-x text-center text-[15px] text-panna">{items.join(' · ')}</p>
      ) : (
        <div className="marquee-track marquee-slow flex w-max">
          <Words items={items} />
          <Words items={items} hidden />
          <Words items={items} hidden />
          <Words items={items} hidden />
        </div>
      )}
    </div>
  );
}
