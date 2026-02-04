import { defineStore } from 'pinia';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

// 凭证因事件结构定义
export interface VoucherEventHeader {
  traceId: string;
  timestamp: number;
  type: 'VOUCHER';
  domain: string; // e.g., 'AUTH'
}

export interface VoucherEvent {
  header: VoucherEventHeader;
  payload: Record<string, any>;
}

// 模拟的 DEPDAT 存储键名
const STORAGE_KEY = 'DEPDAT_SIMULATION';

export const useVoucherStore = defineStore('VoucherStore', {
  state: () => ({
    vouchers: [] as VoucherEvent[],
  }),

  actions: {
    /**
     * 初始化：从 LocalStorage 加载已有凭证
     */
    init() {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          this.vouchers = JSON.parse(stored);
        } catch (e) {
          console.error('[VoucherStore] Failed to parse stored vouchers', e);
          this.vouchers = [];
        }
      }
    },

    /**
     * 入账：将凭证因追加到存储
     */
    append(voucher: VoucherEvent) {
      // 1. 内存追加
      this.vouchers.push(voucher);

      // 2. 模拟磁盘落库 (LocalStorage)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.vouchers));
      
      console.log(`%c[DEPDAT] Voucher appended: ${voucher.header.traceId}`, 'color: #b91c1c; font-weight: bold', voucher);
      
      void TelemetryReporter.report({
        type: 'EVT',
        name: 'voucher_append',
        status: 'success',
        data: {
          domain: voucher.header.domain,
          traceId: voucher.header.traceId,
          payload: voucher.payload
        }
      });
      
      // 3. (可选) 触发下游 Poll 机制或推送
      // 在本阶段暂不直接推送，而是依赖 UI 侧的主动查询或快照监听
    },

    /**
     * 调试用：清空存储
     */
    clear() {
      this.vouchers = [];
      localStorage.removeItem(STORAGE_KEY);
      console.log('[VoucherStore] DEPDAT cleared.');
    }
  }
});
