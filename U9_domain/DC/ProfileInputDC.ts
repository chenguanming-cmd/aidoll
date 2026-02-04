import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

// 中文注解：输入结构 Struct Name { ptr: i32 }
export type NameStruct = {
  ptr: number;
};

// 中文注解：输出结构 Struct Res { ok: bool }
export type ResStruct = {
  ok: boolean;
};

type ValidateResult = {
  ok: boolean;
  reason: 'OK' | 'EMPTY' | 'TOO_LONG' | 'SENSITIVE';
  hit?: string;
};

// 中文注解：用一个“字符串堆”模拟 ptr 指针（ptr=数字ID -> 对应字符串）
class StringHeap {
  private static nextPtr = 1;
  private static pool = new Map<number, string>();

  static alloc(str: string): number {
    const ptr = this.nextPtr++;
    this.pool.set(ptr, str);
    return ptr;
  }

  static read(ptr: number): string {
    return this.pool.get(ptr) ?? '';
  }
}

// 中文注解：BloomFilter（用于“可能命中”的快速筛选；最终仍用 Set 做精确拦截，确保 100% 拦截）
class BloomFilter {
  private readonly bits: Uint8Array;
  private readonly bitCount: number;
  private readonly k: number;
  private readonly seed: number;

  constructor(bitCount: number, k: number, seed: number) {
    const byteCount = Math.max(1, Math.ceil(bitCount / 8));
    this.bits = new Uint8Array(byteCount);
    this.bitCount = byteCount * 8;
    this.k = Math.max(1, k | 0);
    this.seed = seed | 0;
  }

  add(value: string) {
    const v = normalizeWord(value);
    for (let i = 0; i < this.k; i++) {
      const h = fnv1a32(v, (this.seed + i * 0x9e3779b9) | 0);
      const idx = (h >>> 0) % this.bitCount;
      this.bits[idx >>> 3] |= 1 << (idx & 7);
    }
  }

  mayContain(value: string): boolean {
    const v = normalizeWord(value);
    for (let i = 0; i < this.k; i++) {
      const h = fnv1a32(v, (this.seed + i * 0x9e3779b9) | 0);
      const idx = (h >>> 0) % this.bitCount;
      if ((this.bits[idx >>> 3] & (1 << (idx & 7))) === 0) return false;
    }
    return true;
  }
}

function fnv1a32(str: string, seed: number): number {
  let hash = (0x811c9dc5 ^ seed) | 0;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash | 0;
}

function normalizeWord(s: string): string {
  return String(s ?? '').trim().toLowerCase();
}

function getAllNgrams(input: string, minLen: number, maxLen: number): string[] {
  const s = normalizeWord(input);
  const n = s.length;
  const out: string[] = [];
  if (n <= 0) return out;
  const hi = Math.min(maxLen, n);
  for (let len = Math.max(1, minLen); len <= hi; len++) {
    for (let i = 0; i + len <= n; i++) {
      out.push(s.slice(i, i + len));
    }
  }
  return out;
}

const SENSITIVE_WORDS = [
  'admin',
  'test',
  'fuck',
  'shit',
  '色情',
  '赌博',
  '毒品',
  '反动',
  '习近平',
  '法轮功',
];

const SENSITIVE_SET = new Set(SENSITIVE_WORDS.map(normalizeWord).filter(Boolean));
const SENSITIVE_BLOOM = (() => {
  const bf = new BloomFilter(2048, 3, 0x13579bdf);
  for (const w of SENSITIVE_SET) bf.add(w);
  return bf;
})();

// 中文注解：把 Name 写入“共享内存输入缓冲区”（这里用 ArrayBuffer 模拟）
function serializeName(name: string): ArrayBuffer {
  const ptr = StringHeap.alloc(name);
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setInt32(0, ptr | 0, true);
  return buf;
}

function deserializeName(buf: ArrayBuffer): string {
  const view = new DataView(buf);
  const ptr = view.getInt32(0, true) | 0;
  return StringHeap.read(ptr);
}

// 中文注解：WASM Kernel/FSM（Validate）：校验名字是否合法，敏感词必须拦截
function kernelValidateName(inputBuf: ArrayBuffer): ArrayBuffer {
  const name = deserializeName(inputBuf);
  const r = validateName(name);
  const out = new ArrayBuffer(1);
  new DataView(out).setUint8(0, r.ok ? 1 : 0);
  return out;
}

function deserializeRes(buf: ArrayBuffer): ResStruct {
  const ok = new DataView(buf).getUint8(0) !== 0;
  return { ok };
}

function validateName(name: string): ValidateResult {
  const raw = String(name ?? '');
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, reason: 'EMPTY' };
  if (trimmed.length > 16) return { ok: false, reason: 'TOO_LONG' };

  const grams = getAllNgrams(trimmed, 2, 8);
  for (const g of grams) {
    if (!SENSITIVE_BLOOM.mayContain(g)) continue;
    if (SENSITIVE_SET.has(g)) return { ok: false, reason: 'SENSITIVE', hit: g };
  }

  for (const w of SENSITIVE_SET) {
    if (w && normalizeWord(trimmed).includes(w)) return { ok: false, reason: 'SENSITIVE', hit: w };
  }

  return { ok: true, reason: 'OK' };
}

export class ProfileInputDC {
  private static fsmState: 'Idle' | 'Syncing' = 'Idle';

  // 中文注解：P_12 改名的 DC 入口（blur 触发），返回 ok=true/false
  static async dc_profile_edit(newName: string): Promise<{ ok: boolean; reason: ValidateResult['reason']; hit?: string }> {
    const traceId = `profile-edit-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    if (this.fsmState !== 'Idle') {
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_profile_edit',
        status: 'warning',
        data: { ok: false, reason: 'BUSY' },
      });
      return { ok: false, reason: 'SENSITIVE' };
    }

    this.fsmState = 'Syncing';
    try {
      const input = serializeName(newName);
      const output = kernelValidateName(input);
      const res = deserializeRes(output);

      const detail = validateName(newName);
      const ok = res.ok && detail.ok;

      if (ok) {
        try {
          const factStore = useFactStore();
          factStore.append({
            header: {
              traceId,
              timestamp: Date.now(),
              type: 'FACT' as const,
              domain: 'USER',
            },
            payload: {
              event: 'FACT_EDIT',
              field: 'nickname',
              value: String(newName ?? '').trim(),
              ts: Date.now(),
            },
          } as any);
        } catch { }
      }

      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_profile_edit',
        status: ok ? 'success' : 'blocked',
        data: { ok, reason: detail.reason, hit: detail.hit },
      });

      return { ok, reason: detail.reason, hit: detail.hit };
    } finally {
      this.fsmState = 'Idle';
    }
  }
}

