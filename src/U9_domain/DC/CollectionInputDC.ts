import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import type { CollectionItemDTO } from '@/U3_api/P_9/A_Collection';

export type CharFilter = {
  mask: number;
};

function normalizeMask(mask: number): number {
  return (Number(mask) & 0xff) >>> 0;
}

function typeToMask(t: CollectionItemDTO['type']): number {
  if (t === 'Card') return 1;
  if (t === 'Script') return 2;
  if (t === 'Video') return 4;
  return 0;
}

function serializeFilter(filter: CharFilter): ArrayBuffer {
  const buf = new ArrayBuffer(1);
  new DataView(buf).setUint8(0, normalizeMask(filter.mask));
  return buf;
}

function deserializeFilter(buf: ArrayBuffer): CharFilter {
  const mask = new DataView(buf).getUint8(0);
  return { mask };
}

function kernelApplyFilter(inputBuf: ArrayBuffer, items: CollectionItemDTO[]): CollectionItemDTO[] {
  const { mask } = deserializeFilter(inputBuf);
  if (!mask) return [];
  return items.filter((it) => (typeToMask(it.type) & mask) !== 0);
}

export class CollectionInputDC {
  static dc_char_filter(filter: CharFilter, items: CollectionItemDTO[]): CollectionItemDTO[] {
    const traceId = `char-filter-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const safeItems = Array.isArray(items) ? items : [];
    const input = serializeFilter(filter);
    const result = kernelApplyFilter(input, safeItems);

    try {
      const factStore = useFactStore();
      factStore.append({
        header: {
          traceId,
          timestamp: Date.now(),
          type: 'FACT' as const,
          domain: 'STRATEGY',
        },
        payload: {
          event: 'FACT_CHAR_FILTER',
          mask: normalizeMask(filter?.mask),
          inCount: safeItems.length,
          outCount: result.length,
          ts: Date.now(),
        },
      } as any);
    } catch { }

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_char_filter',
      status: 'success',
      data: { mask: normalizeMask(filter?.mask), inCount: safeItems.length, outCount: result.length },
    });

    return result;
  }
}

