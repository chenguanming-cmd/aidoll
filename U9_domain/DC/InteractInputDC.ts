import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { InteractSerializer } from './InteractSerializer';
import { InteractRenderer } from './InteractRenderer';

type TouchCtx = {
  clientX: number;
  clientY: number;
};

export class InteractInputDC {
  static async dc_interact_touch(part: number, ctx: TouchCtx): Promise<void> {
    const traceId = `touch-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const fact = {
      header: {
        traceId,
        timestamp: Date.now(),
        type: 'FACT' as const,
        domain: 'INTERACT',
      },
      payload: {
        event: 'FACT_TOUCH_REQ',
        part: part & 0xff,
        ts: Date.now(),
      },
    };

    try {
      const factStore = useFactStore();
      factStore.append(fact as any);
    } catch { }

    const result = await InteractSerializer.serializeTouch(part);

    InteractRenderer.render_touch(result, ctx);

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_interact_touch',
      status: result.ok ? 'success' : 'rejected',
      data: { part: part & 0xff, ok: result.ok, motion: result.motion, voice: result.voice, aff: result.aff },
    });
  }
}

