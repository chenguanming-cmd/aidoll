import { defineStore } from 'pinia';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';
import { apiClient } from '@/U3_api/apiClient';

// 快照结构定义
// 模拟 FEDEPDAT_SNAPSHOT
export interface AuthSnapshot {
  isLoggedIn: boolean;
  userId: string | null;
  token: string | null;
  lastError: string | null;
  lastUpdated: number;
  configVer: string | null;
  config: Record<string, any> | null;
  keychain: Record<string, any> | null;
  lastConfigSyncAt: number;
  lastKeychainSyncAt: number;
  lastChatInteractAt: number;
  lastChatInteractOk: boolean | null;
  lastChatLogAt: number;
  lastChatLogOk: boolean | null;
}

export const useSnapshotStore = defineStore('SnapshotStore', {
  state: (): AuthSnapshot => ({
    isLoggedIn: false,
    userId: null,
    token: null,
    lastError: null,
    lastUpdated: 0,
    configVer: null,
    config: null,
    keychain: null,
    lastConfigSyncAt: 0,
    lastKeychainSyncAt: 0,
    lastChatInteractAt: 0,
    lastChatInteractOk: null,
    lastChatLogAt: 0,
    lastChatLogOk: null,
  }),

  actions: {
    /**
     * 启动快照同步
     * 监听 VoucherStore 的变化，实时计算最新状态
     */
    startSync() {
      const voucherStore = useVoucherStore();

      try {
        const lastVoucher = voucherStore.vouchers[voucherStore.vouchers.length - 1];
        if (lastVoucher) this.applyVoucher(lastVoucher);
      } catch { }
      
      voucherStore.$subscribe((mutation, state) => {
        // 当凭证库发生变化时，重新聚合状态
        // 简化起见，我们只处理最新的凭证
        // 真实场景可能是 Event Sourcing 的重放或 Reducer
        const lastVoucher = state.vouchers[state.vouchers.length - 1];
        if (lastVoucher) {
          this.applyVoucher(lastVoucher);
        }
      });
    },

    /**
     * 应用凭证到快照 (Reducer)
     */
    applyVoucher(voucher: any) {
      const domain = String(voucher?.header?.domain || '').toUpperCase();
      const payload = voucher?.payload ?? {};

      if (domain === 'AUTH') {
        if (payload.status === 'SUCCESS') {
          this.isLoggedIn = true;
          this.userId = payload.userId ?? null;
          this.token = payload.token ?? null;
          this.lastError = null;
          this.lastUpdated = Date.now();
          console.log('[SnapshotStore] State updated: Logged In');
          return;
        }
        if (payload.status === 'FAILURE') {
          this.isLoggedIn = false;
          this.lastError = payload.reason ?? null;
          this.lastUpdated = Date.now();
          console.log('[SnapshotStore] State updated: Login Failed -', this.lastError);
          return;
        }
      }

      if (domain === 'CONFIG') {
        if (payload.event === 'VCH_CONFIG_SYNC') {
          this.config = (payload.config && typeof payload.config === 'object') ? payload.config : null;
          this.configVer = typeof payload.configVer === 'string' ? payload.configVer : this.configVer;
          this.lastConfigSyncAt = typeof payload.ts === 'number' ? payload.ts : Date.now();
          this.lastUpdated = Date.now();
          return;
        }
      }

      if (domain === 'KEYCHAIN') {
        if (payload.event === 'VCH_KEYCHAIN_SYNC') {
          this.keychain = (payload.keychain && typeof payload.keychain === 'object') ? payload.keychain : null;
          this.configVer = typeof payload.configVer === 'string' ? payload.configVer : this.configVer;
          this.lastKeychainSyncAt = typeof payload.ts === 'number' ? payload.ts : Date.now();
          this.lastUpdated = Date.now();
          return;
        }
      }

      if (domain === 'CHAT') {
        if (payload.event === 'VCH_CHAT_INTERACT_RESULT') {
          this.lastChatInteractAt = typeof payload.ts === 'number' ? payload.ts : Date.now();
          this.lastChatInteractOk = typeof payload.ok === 'boolean' ? payload.ok : this.lastChatInteractOk;
          this.lastUpdated = Date.now();
          return;
        }
        if (payload.event === 'VCH_CHAT_CLIENT_SELECTION_LOGGED') {
          this.lastChatLogAt = typeof payload.ts === 'number' ? payload.ts : Date.now();
          this.lastChatLogOk = typeof payload.ok === 'boolean' ? payload.ok : this.lastChatLogOk;
          this.lastUpdated = Date.now();
          return;
        }
      }
    },

    async syncConfig(reason: string = 'APP_LAUNCH', opts?: { force?: boolean }) {
      const now = Date.now();
      if (!opts?.force && this.lastConfigSyncAt > 0 && now - this.lastConfigSyncAt < 15_000) return;

      const voucherStore = useVoucherStore();
      const traceId = `config-${now}`;
      const getPath = () => {
        try {
          const v = globalThis?.localStorage?.getItem('AIDOLL_API_CONFIG_PATH');
          if (v && typeof v === 'string' && v.trim().length > 0) return v.trim();
        } catch { }
        return '/config/sync';
      };

      try {
        const resp = await apiClient.post(getPath(), { reason, ts: now });
        const data: any = (resp as any)?.Data ?? null;
        const configVer =
          (data && typeof data === 'object' && (data.configVer ?? data.version ?? data.ver)) ??
          (resp as any)?.configVer ??
          null;

        const cfg =
          data && typeof data === 'object'
            ? (data.config && typeof data.config === 'object' ? data.config : data)
            : null;

        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CONFIG' },
          payload: { event: 'VCH_CONFIG_SYNC', ok: true, ts: now, reason, configVer: configVer ? String(configVer) : null, config: cfg },
        } as any);
      } catch (e) {
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CONFIG' },
          payload: { event: 'VCH_CONFIG_SYNC', ok: false, ts: now, reason },
        } as any);
      }
    },

    async syncKeychain(reason: string = 'LOGIN_SUCCESS') {
      const now = Date.now();
      const voucherStore = useVoucherStore();
      const traceId = `keychain-${now}`;
      const getPath = () => {
        try {
          const v = globalThis?.localStorage?.getItem('AIDOLL_API_KEYCHAIN_PATH');
          if (v && typeof v === 'string' && v.trim().length > 0) return v.trim();
        } catch { }
        return '/user/keychain';
      };

      try {
        const resp = await apiClient.post(getPath(), { userId: this.userId ?? undefined, ts: now, reason });
        const data: any = (resp as any)?.Data ?? null;
        const keychain = data && typeof data === 'object' ? data : null;
        const configVer =
          (keychain && typeof keychain === 'object' && (keychain.configVer ?? keychain.version ?? keychain.ver)) ??
          (resp as any)?.configVer ??
          null;

        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'KEYCHAIN' },
          payload: {
            event: 'VCH_KEYCHAIN_SYNC',
            ok: true,
            ts: now,
            reason,
            configVer: configVer ? String(configVer) : null,
            keychain,
          },
        } as any);
      } catch (e) {
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'KEYCHAIN' },
          payload: { event: 'VCH_KEYCHAIN_SYNC', ok: false, ts: now, reason },
        } as any);
      }
    }
  }
});
