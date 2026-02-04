// U7_utils/fullscreen.ts
export type FullscreenOpts = {
  target?: string | HTMLElement;
  lockOrientation?: 'portrait' | 'landscape';
};

function pickEl(t?: string | HTMLElement): HTMLElement {
  if (!t) return document.documentElement as HTMLElement;
  return typeof t === 'string' ? (document.querySelector(t) as HTMLElement) : t;
}

export async function enterFullscreen(opts: FullscreenOpts = {}) {
  const el = pickEl(opts.target);
  const rfs: any =
    el.requestFullscreen ||
    (el as any).webkitRequestFullscreen ||
    (el as any).msRequestFullscreen;

  try {
    if (rfs) {
      await rfs.call(el);
      if (opts.lockOrientation && (screen as any).orientation?.lock) {
        try { await (screen as any).orientation.lock(opts.lockOrientation); } catch {}
      }
    } else {
      enableIOSFallback();
      setTimeout(() => window.scrollTo(0, 1), 0);
    }
  } catch {
    enableIOSFallback();
    setTimeout(() => window.scrollTo(0, 1), 0);
  }
}

export function exitFullscreen() {
  const xfs: any =
    document.exitFullscreen ||
    (document as any).webkitExitFullscreen ||
    (document as any).msExitFullscreen;
  try { xfs?.call(document); } catch {}
}

export function isFullscreen(): boolean {
  return !!(
    document.fullscreenElement ||
    (document as any).webkitFullscreenElement ||
    (document as any).msFullscreenElement
  );
}

let iosFallbackBound = false;
function enableIOSFallback() {
  if (iosFallbackBound) return;
  iosFallbackBound = true;

  const apply = () => {
    const h = (window.visualViewport?.height ?? window.innerHeight ?? 0);
    document.documentElement.style.setProperty('--vh', `${h}px`);
  };
  apply();
  window.addEventListener('resize', apply, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(apply, 50));
  document.documentElement.classList.add('use-ios-vh');
}
