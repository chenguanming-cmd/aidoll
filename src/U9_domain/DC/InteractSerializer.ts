import { InteractWasmAdapter } from './InteractWasmAdapter';

export type InteractReact = {
  ok: boolean;
  motion: number;
  voice: number;
  aff: number;
};

let fallbackLastRewardMs = -1;
let fallbackAff = 0;
const CD_MS = 1200;

function safeNowMs(): number {
  const now =
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  const n = Math.floor(now);
  return n > 2147483647 ? (n % 2147483647) : n;
}

function fallbackHandleTouch(part: number, nowMs: number): InteractReact {
  if (fallbackLastRewardMs >= 0 && nowMs - fallbackLastRewardMs < CD_MS) {
    return { ok: false, motion: 0, voice: 0, aff: fallbackAff };
  }

  fallbackLastRewardMs = nowMs;
  fallbackAff += 1;
  const voice = (nowMs + part * 97) % 3;
  const motion = part;
  return { ok: true, motion, voice, aff: fallbackAff };
}

export class InteractSerializer {
  static async serializeTouch(part: number): Promise<InteractReact> {
    const nowMs = safeNowMs();

    try {
      const wasm = InteractWasmAdapter.getInstance();
      await wasm.init();

      if (!wasm.isAvailable()) {
        return fallbackHandleTouch(part, nowMs);
      }

      wasm.writeTouchToInput(part, nowMs);
      wasm.handleTouch();
      return wasm.readReactFromOutput();
    } catch {
      return fallbackHandleTouch(part, nowMs);
    }
  }
}

