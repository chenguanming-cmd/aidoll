import type { RuntimeContext } from '../types/RuntimeContext';

function getDeviceTier(): RuntimeContext['deviceTier'] {
  try {
    const ua = typeof navigator !== 'undefined' ? String(navigator.userAgent || '') : '';
    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);

    // @ts-ignore
    const mem = typeof navigator !== 'undefined' ? Number(navigator.deviceMemory || 0) : 0;
    const cores = typeof navigator !== 'undefined' ? Number(navigator.hardwareConcurrency || 0) : 0;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tierRank = (t: RuntimeContext['deviceTier']): number =>
      t === 'low' ? 0 : t === 'mid' ? 1 : 2;
    const fromRank = (r: number): RuntimeContext['deviceTier'] =>
      r <= 0 ? 'low' : r === 1 ? 'mid' : 'high';

    let cpuTier: RuntimeContext['deviceTier'] = 'mid';
    if (cores > 0 && cores <= 4) cpuTier = 'low';
    else if (cores > 0 && cores <= 6) cpuTier = 'mid';
    else if (cores > 0) cpuTier = 'high';

    let memTier: RuntimeContext['deviceTier'] = 'mid';
    if (mem > 0 && mem <= 2) memTier = 'low';
    else if (mem > 0 && mem <= 4) memTier = 'mid';
    else if (mem > 0) memTier = 'high';

    let base: RuntimeContext['deviceTier'] = fromRank(Math.min(tierRank(cpuTier), tierRank(memTier)));

    if (isMobile && base === 'high' && (mem > 0 && mem <= 6)) base = 'mid';
    if (prefersReducedMotion && base === 'high') base = 'mid';
    if (prefersReducedMotion && base === 'mid' && isMobile) base = 'low';

    return base;
  } catch {
    return 'mid';
  }
}

function getIsForeground(): boolean {
  try {
    if (typeof document === 'undefined') return true;
    return document.visibilityState !== 'hidden';
  } catch {
    return true;
  }
}

function getNetworkType(): RuntimeContext['network'] {
  try {
    // @ts-ignore
    const effective: string | undefined = typeof navigator !== 'undefined' && navigator?.connection?.effectiveType;
    if (!effective) return 'wifi';
    if (effective.includes('2g')) return '2g';
    if (effective.includes('3g')) return '3g';
    if (effective.includes('4g')) return '4g';
    return 'wifi';
  } catch {
    return 'wifi';
  }
}

function estimateBandwidthKBps(net: RuntimeContext['network']): number {
  switch (net) {
    case 'offline': return 0;
    case '2g': return 128;
    case '3g': return 512;
    case '4g': return 4096;
    case 'wifi': return 10240;
    default: return 2048;
  }
}

function getSelectedRoleId(): string {
  try {
    const g = (globalThis as any).__AIDOLL_SELECTED_ROLE_ID__;
    const s1 = String(g ?? '').trim();
    if (s1) return s1;
  } catch { }

  try {
    const s2 = globalThis?.localStorage?.getItem('AIDOLL_CHAT_LAST_ROLE_ID');
    return String(s2 ?? '').trim();
  } catch {
    return '';
  }
}

export function getDefaultContext(): RuntimeContext {
  const network = getNetworkType();
  const bandwidthBudgetKBps = estimateBandwidthKBps(network);
  return {
    deviceTier: getDeviceTier(),
    network,
    isForeground: getIsForeground(),
    bandwidthBudgetKBps,
    selectedRoleId: getSelectedRoleId() || undefined,
  };
}
