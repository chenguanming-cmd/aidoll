// 通用逐帧调度器：传入 (dt) 回调，每帧调用一次
// dt 单位为秒，用于做基于时间的动画 / 轮询
export type Tick = (dt: number) => void;

// 订阅者结构体：保存回调和是否激活状态
type Subscriber = {
  tick: Tick;
  active: boolean;
};

// 当前所有订阅者
let subscribers: Subscriber[] = [];
// requestAnimationFrame 句柄
let rafId: number | null = null;
// 上一帧时间戳（毫秒）
let lastT = 0;

// 获取当前高精度时间（毫秒）
function nowMs(): number {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now();
  return Date.now();
}

// 启动全局渲染循环（只会启动一次）
function startLoop() {
  if (rafId != null) return;
  lastT = nowMs();

  const loop = () => {
    // 下一帧继续循环
    rafId = requestAnimationFrame(loop);
    const t = nowMs();
    // 换算成秒：dt = (本帧时间 - 上一帧时间) / 1000
    const dt = Math.max(0, (t - lastT) / 1000);
    lastT = t;

    if (subscribers.length === 0) return;

    // 遍历所有订阅者，调用各自的 tick 回调
    for (const s of subscribers) {
      if (!s.active) continue;
      try {
        s.tick(dt);
      } catch { }
    }
  };

  rafId = requestAnimationFrame(loop);
}

// 如果没有激活的订阅者了，则停止循环，节省性能
function stopLoopIfIdle() {
  if (subscribers.some(s => s.active)) return;
  if (rafId != null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

// 外部订阅入口：传入 tick 回调，返回取消订阅函数
export function subscribe(tick: Tick): () => void {
  const sub: Subscriber = { tick, active: true };
  subscribers.push(sub);
  startLoop();

  return () => {
    sub.active = false;
    subscribers = subscribers.filter(s => s.active);
    stopLoopIfIdle();
  };
}
