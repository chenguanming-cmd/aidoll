type Handler<T = any> = (payload?: T) => void;

type EventPolicy = {
  coalesce?: boolean;
  throttleMs?: number;
  cooldownMs?: number;
};

class SimpleBus {
  private listeners = new Map<string, Handler<any>[]>();
  private policies = new Map<string, EventPolicy>();
  private lastEmitAt = new Map<string, number>();

  private pending = new Map<string, any>();
  private flushScheduled = false;

  on<T = any>(event: string, handler: Handler<T>) {
    const arr = this.listeners.get(event) ?? [];
    arr.push(handler as Handler<any>);
    this.listeners.set(event, arr);
  }

  off<T = any>(event: string, handler: Handler<T>) {
    const arr = this.listeners.get(event);
    if (!arr) return;
    this.listeners.set(event, arr.filter(h => h !== (handler as Handler<any>)));
  }

  usePolicy(event: string, policy: EventPolicy) {
    const prev = this.policies.get(event) ?? {};
    this.policies.set(event, { ...prev, ...policy });
  }

  clearPending(event: string) {
    this.pending.delete(event);
  }

  emit<T = any>(event: string, payload?: T) {
    const policy = this.policies.get(event);
    if (policy?.coalesce) {
      this.pending.set(event, payload);
      this.scheduleFlush();
      return;
    }
    this.dispatch(event, payload);
  }

  private scheduleFlush() {
    if (this.flushScheduled) return;
    this.flushScheduled = true;

    const schedule =
      typeof requestAnimationFrame === 'function'
        ? (cb: () => void) => requestAnimationFrame(cb)
        : (cb: () => void) => setTimeout(cb, 0);

    schedule(() => this.flush());
  }

  private flush() {
    this.flushScheduled = false;
    if (this.pending.size === 0) return;

    const entries = Array.from(this.pending.entries());
    this.pending.clear();

    for (const [event, payload] of entries) {
      this.dispatch(event, payload);
    }
  }

  private dispatch<T = any>(event: string, payload?: T) {
    const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    const policy = this.policies.get(event);
    const last = this.lastEmitAt.get(event) ?? -Infinity;

    if (policy?.cooldownMs && now - last < policy.cooldownMs) return;
    if (policy?.throttleMs && now - last < policy.throttleMs) return;

    this.lastEmitAt.set(event, now);
    this.listeners.get(event)?.forEach(h => h(payload));
  }
}

export const eventBus = new SimpleBus();

export function bindDefaultEventPolicies() {
  eventBus.usePolicy('screenShake', { cooldownMs: 1500, coalesce: true });
  eventBus.usePolicy('pinkRingPulse', { coalesce: true });
  eventBus.usePolicy('judgeSound', { throttleMs: 80, coalesce: true });
  eventBus.usePolicy('updateProgress', { coalesce: true });
  eventBus.usePolicy('audioLevel', { coalesce: true });
}
