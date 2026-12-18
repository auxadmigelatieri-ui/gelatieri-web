import { useEffect, type RefObject } from 'react';

/**
 * Background loops on phones. React sets `muted` only as a property, and iOS decides about
 * autoplay from the attributes, so they are written by hand before playing. When the phone
 * still blocks autoplay (iPhone Low Power Mode, Android data saver), the loop starts on the
 * visitor's first tap anywhere on the page instead of waiting on the system play button.
 */
export function useInlineVideo(ref: RefObject<HTMLVideoElement | null>, active = true) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    if (!active) {
      v.pause();
      return;
    }
    const tryPlay = () => {
      if (!v.paused) return;
      const p = v.play();
      if (p) p.catch(() => {});
    };
    tryPlay();
    v.addEventListener('canplay', tryPlay);
    window.addEventListener('touchend', tryPlay, { passive: true });
    window.addEventListener('click', tryPlay);
    document.addEventListener('visibilitychange', tryPlay);
    return () => {
      v.removeEventListener('canplay', tryPlay);
      window.removeEventListener('touchend', tryPlay);
      window.removeEventListener('click', tryPlay);
      document.removeEventListener('visibilitychange', tryPlay);
    };
  }, [ref, active]);
}
