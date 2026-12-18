export const PRIVACY_URL = `${import.meta.env.BASE_URL}aviso-de-privacidad/`;

/** One line under every form that sends personal data. */
export function PrivacyNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[12px] leading-relaxed text-[var(--fg-soft)] ${className}`}>
      Al enviar tus datos aceptas nuestro{' '}
      <a href={PRIVACY_URL} target="_blank" rel="noopener" className="underline decoration-[var(--line)] underline-offset-[3px] hover:text-[var(--fg)]">
        aviso de privacidad
      </a>
      .
    </p>
  );
}
