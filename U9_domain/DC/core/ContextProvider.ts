import type { RuntimeContext } from '../types/RuntimeContext';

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

export function getDefaultContext(): RuntimeContext {
  const network = getNetworkType();
  const bandwidthBudgetKBps = estimateBandwidthKBps(network);
  return {
    deviceTier: 'mid',
    network,
    isForeground: true,
    bandwidthBudgetKBps,
  };
}