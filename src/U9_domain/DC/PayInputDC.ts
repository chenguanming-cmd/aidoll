import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { useS99_2Store } from '@/U4_stores/S_106/S_99_2';
import { useS99_3Store } from '@/U4_stores/S_106/S_99_3';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';

export type PayReceipt = {
  sku: string;
  transactionId: string;
  diamonds: number;
  startedAt?: number;
  paidAt?: number;
};

type PayCallbackResult = {
  ok: boolean;
  duplicated: boolean;
  bal: number;
  vipLv: number;
  latencyMs?: number;
};

const PROCESSED_KEY = 'PAY_CB_PROCESSED_V1';
const PROCESSED_LIMIT = 200;

function safeParseJson<T>(s: string | null): T | null {
  if (!s) return null;
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
}

function loadProcessedList(): string[] {
  const list = safeParseJson<string[]>(localStorage.getItem(PROCESSED_KEY));
  if (!Array.isArray(list)) return [];
  return list.filter((x) => typeof x === 'string' && x.length > 0).slice(-PROCESSED_LIMIT);
}

function saveProcessedList(list: string[]) {
  try {
    localStorage.setItem(PROCESSED_KEY, JSON.stringify(list.slice(-PROCESSED_LIMIT)));
  } catch { }
}

export class PayInputDC {
  private static fsmState: 'Idle' | 'Syncing' = 'Idle';

  private static isSqlEnabled(): boolean {
    try {
      return localStorage.getItem('dc_pay_sql') === '1';
    } catch {
      return false;
    }
  }

  private static async trySqlTrace(data: {
    eventType: string;
    tx: string;
    sku: string;
    diamonds: number;
    balBefore?: number;
    balAfter?: number;
    vipLv?: number;
    duplicated?: boolean;
    latencyMs?: number;
    decisionPath: string;
  }): Promise<void> {
    if (!this.isSqlEnabled()) return;
    try {
      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();
      sqlite.run(
        `
          INSERT INTO pay_trace (
            event_type, transaction_id, sku, diamonds,
            bal_before, bal_after, vip_level, duplicated, latency_ms, decision_path
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          data.eventType,
          data.tx,
          data.sku,
          Number.isFinite(data.diamonds) ? Math.trunc(data.diamonds) : 0,
          Number.isFinite(data.balBefore as any) ? Math.trunc(data.balBefore as number) : null,
          Number.isFinite(data.balAfter as any) ? Math.trunc(data.balAfter as number) : null,
          Number.isFinite(data.vipLv as any) ? Math.trunc(data.vipLv as number) : null,
          data.duplicated ? 1 : 0,
          Number.isFinite(data.latencyMs as any) ? Math.trunc(data.latencyMs as number) : null,
          data.decisionPath,
        ]
      );
    } catch { }
  }

  private static async trySqlMarkProcessed(payload: {
    traceId: string;
    tx: string;
    sku: string;
    diamonds: number;
    paidAt?: number;
  }): Promise<void> {
    if (!this.isSqlEnabled()) return;
    try {
      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();
      const paidAtIso =
        typeof payload.paidAt === 'number' && Number.isFinite(payload.paidAt)
          ? new Date(payload.paidAt).toISOString()
          : null;
      sqlite.run(
        `
          INSERT OR REPLACE INTO pay_processed (transaction_id, sku, diamonds, paid_at, trace_id)
          VALUES (?, ?, ?, ?, ?)
        `,
        [payload.tx, payload.sku, Math.trunc(payload.diamonds), paidAtIso, payload.traceId]
      );
    } catch { }
  }

  static async dc_pay_callback(receipt: PayReceipt): Promise<PayCallbackResult> {
    const traceId = `pay-cb-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    if (this.fsmState !== 'Idle') {
      const assetsStore = useS99_2Store();
      const bal = Number(assetsStore.diamondCount ?? 0);
      const vipLv = Number((assetsStore as any).vipLevel ?? 0);
      await this.trySqlTrace({
        eventType: 'PAY_CB',
        tx: String(receipt?.transactionId ?? '').trim(),
        sku: String(receipt?.sku ?? '').trim(),
        diamonds: Number(receipt?.diamonds ?? 0),
        balBefore: bal,
        balAfter: bal,
        vipLv,
        duplicated: false,
        latencyMs: undefined,
        decisionPath: 'BUSY',
      });
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_pay_callback',
        status: 'warning',
        data: { ok: false, reason: 'BUSY', transactionId: receipt?.transactionId, sku: receipt?.sku },
      });
      return { ok: false, duplicated: false, bal, vipLv };
    }

    this.fsmState = 'Syncing';
    const t0 = Date.now();
    try {
      const tx = String(receipt?.transactionId ?? '').trim();
      const sku = String(receipt?.sku ?? '').trim();
      const diamonds = Number(receipt?.diamonds ?? 0);
      const paidAt = typeof receipt?.paidAt === 'number' ? receipt.paidAt : Date.now();
      const startedAt = typeof receipt?.startedAt === 'number' ? receipt.startedAt : undefined;
      const latencyMs = startedAt ? Math.max(0, paidAt - startedAt) : undefined;

      if (!tx || !sku || !Number.isFinite(diamonds) || diamonds <= 0) {
        const assetsStore = useS99_2Store();
        const bal = Number(assetsStore.diamondCount ?? 0);
        const vipLv = Number((assetsStore as any).vipLevel ?? 0);
        await this.trySqlTrace({
          eventType: 'PAY_CB',
          tx,
          sku,
          diamonds,
          balBefore: bal,
          balAfter: bal,
          vipLv,
          duplicated: false,
          latencyMs,
          decisionPath: 'INVALID_INPUT',
        });
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'dc_pay_callback',
          status: 'failure',
          data: { ok: false, reason: 'INVALID_INPUT', transactionId: tx, sku, diamonds },
        });
        return { ok: false, duplicated: false, bal, vipLv, latencyMs };
      }

      const processed = loadProcessedList();
      if (processed.includes(tx)) {
        const assetsStore = useS99_2Store();
        await assetsStore.initAssets();
        const bal = Number(assetsStore.diamondCount ?? 0);
        const vipLv = Number((assetsStore as any).vipLevel ?? 0);
        await this.trySqlTrace({
          eventType: 'PAY_CB',
          tx,
          sku,
          diamonds,
          balBefore: bal,
          balAfter: bal,
          vipLv,
          duplicated: true,
          latencyMs,
          decisionPath: 'DUPLICATE_LOCAL',
        });
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'dc_pay_callback',
          status: 'success',
          data: { ok: true, duplicated: true, transactionId: tx, sku, diamonds, balance: bal, vipLv, latencyMs },
        });
        return { ok: true, duplicated: true, bal, vipLv, latencyMs };
      }

      const factStore = useFactStore();
      try {
        factStore.append({
          header: { traceId, timestamp: Date.now(), type: 'FACT', domain: 'PAY' },
          payload: { event: 'FACT_PAY', transactionId: tx, sku, diamonds, ts: Date.now(), latencyMs },
        });
      } catch { }

      const assetsStore = useS99_2Store();
      await assetsStore.initAssets();
      const beforeBal = Number(assetsStore.diamondCount ?? 0);

      assetsStore.openAssetToast('diamond', diamonds, '充值到账');

      const afterBal = Number(assetsStore.diamondCount ?? (beforeBal + diamonds));
      if (typeof (assetsStore as any).recalcVipLevel === 'function') {
        try {
          (assetsStore as any).recalcVipLevel();
        } catch { }
      }
      const vipLv = Number((assetsStore as any).vipLevel ?? 0);

      try {
        const dialogStore = useS99_3Store();
        dialogStore.openSysDialog({
          title: `充值成功：+${diamonds} 钻石\n当前余额：${afterBal}`,
          buttonText: '好的',
          imageUrl: '/static/images/P_99/P_99_E_51.svg',
          action: 'close',
        });
      } catch { }

      processed.push(tx);
      saveProcessedList(processed);
      await this.trySqlMarkProcessed({ traceId, tx, sku, diamonds, paidAt });
      await this.trySqlTrace({
        eventType: 'PAY_CB',
        tx,
        sku,
        diamonds,
        balBefore: beforeBal,
        balAfter: afterBal,
        vipLv,
        duplicated: false,
        latencyMs,
        decisionPath: 'OK',
      });

      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_pay_callback',
        status: 'success',
        data: {
          ok: true,
          duplicated: false,
          transactionId: tx,
          sku,
          diamonds,
          balance_before: beforeBal,
          balance_after: afterBal,
          vipLv,
          latencyMs,
          costMs: Date.now() - t0,
        },
      });

      return { ok: true, duplicated: false, bal: afterBal, vipLv, latencyMs };
    } finally {
      this.fsmState = 'Idle';
    }
  }
}
