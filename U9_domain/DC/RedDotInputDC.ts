import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

// 输入结构：Counts { mail: u32 }
export type Counts = {
  mail: number;
};

// 输出结构：RedDot { root: bool }
export type RedDot = {
  root: boolean;
};

// 把 Counts 写入“共享内存输入缓冲区”（这里用 ArrayBuffer 模拟）
function serializeCounts(counts: Counts): ArrayBuffer {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setUint32(0, (counts.mail >>> 0), true);
  return buf;
}

// 从“共享内存输入缓冲区”读回 Counts
function deserializeCounts(buf: ArrayBuffer): Counts {
  const view = new DataView(buf);
  return { mail: view.getUint32(0, true) >>> 0 };
}

// WASM Kernel/FSM：红点树聚合（位运算）
// 规则：Root = ChildA | ChildB
// 这里先用 mail>0 作为 ChildA，ChildB 预留为 0（未来可扩展）
function kernelAggregateCountsToRedDot(inputBuf: ArrayBuffer): ArrayBuffer {
  const counts = deserializeCounts(inputBuf);
  const childA = counts.mail > 0 ? 1 : 0;
  const childB = 0;
  const rootMask = (childA | childB) >>> 0;

  const out = new ArrayBuffer(1);
  new DataView(out).setUint8(0, rootMask !== 0 ? 1 : 0);
  return out;
}

// 从“共享内存输出缓冲区”读回 RedDot
function deserializeRedDot(buf: ArrayBuffer): RedDot {
  const view = new DataView(buf);
  return { root: view.getUint8(0) !== 0 };
}

export class RedDotInputDC {
  // 记住上一次的快照：避免每次 tick 都刷 Fact（只在变化时写）
  private static lastSnapshot: { mail: number; root: boolean } | null = null;

  // DC：tick 触发的数据同步入口（dc_reddot_sync）
  static dc_reddot_sync(counts: Counts): RedDot {
    const traceId = `reddot-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    // 1) Serializer：Counts -> 输入缓冲区
    const input = serializeCounts(counts);
    // 2) WASM Kernel/FSM：输入缓冲区 -> 输出缓冲区（位运算聚合红点树）
    const output = kernelAggregateCountsToRedDot(input);
    // 3) Renderer/DC：输出缓冲区 -> RedDot 结构
    const redDot = deserializeRedDot(output);

    const mail = counts.mail >>> 0;
    const snapshot = { mail, root: redDot.root };
    const changed =
      !RedDotInputDC.lastSnapshot ||
      RedDotInputDC.lastSnapshot.mail !== snapshot.mail ||
      RedDotInputDC.lastSnapshot.root !== snapshot.root;

    if (changed) {
      RedDotInputDC.lastSnapshot = snapshot;
      try {
        const factStore = useFactStore();
        // 观测点：Fact_Dot（用于点击率/曝光统计等后续分析）
        factStore.append({
          header: {
            traceId,
            timestamp: Date.now(),
            type: 'FACT' as const,
            domain: 'USER',
          },
          payload: {
            event: 'FACT_DOT',
            mail,
            root: redDot.root,
            ts: Date.now(),
          },
        } as any);
      } catch { }
    }

    // 遥测：记录一次 dc_reddot_sync 的执行结果
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_reddot_sync',
      status: 'success',
      data: { mail, root: redDot.root },
    });

    return redDot;
  }
}
