import { defineStore } from 'pinia';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

// 事实因事件结构定义
export interface FactEventHeader {
  traceId: string;
  timestamp: number;
  type: 'FACT';
  domain: string; // e.g., 'AUTH'
}

export interface FactEvent {
  header: FactEventHeader;
  payload: Record<string, any>; // Key 为 FID
}

// 模拟的 BE_SAGADAT 存储键名
const STORAGE_KEY = 'BE_SAGADAT_SIMULATION';

export const useFactStore = defineStore('FactStore', {
  state: () => ({
    events: [] as FactEvent[],
  }),

  actions: {
    /**
     * 初始化：从 LocalStorage 加载已有事件
     */
    init() {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          this.events = JSON.parse(stored);
        } catch (e) {
          console.error('[FactStore] Failed to parse stored events', e);
          this.events = [];
        }
      }
    },

    /**
     * 落库：将事实因追加到存储
     */
    append(event: FactEvent) {
      // 1. 内存追加
      this.events.push(event);

      // 2. 模拟磁盘落库 (LocalStorage)
      // 注意：实际生产中这是 append-only log file
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
      
      console.log(`[FactStore] Event appended to BE_SAGADAT: ${event.header.traceId}`);

      void TelemetryReporter.report({
        type: 'EVT',
        name: 'fact_append',
        status: 'success',
        data: {
          domain: event.header.domain,
          traceId: event.header.traceId,
          payload: event.payload
        }
      });
      
      // 3. 触发发布
      this.publish(event);
    },

    /**
     * 发布：模拟发送到 Kafka
     */
    publish(event: FactEvent) {
      console.log(`%c[Kafka Producer] Publishing FACT event:`, 'color: #7f1d1d; font-weight: bold', event);

      void TelemetryReporter.report({
        type: 'EVT',
        name: 'fact_publish',
        status: 'success',
        data: {
          domain: event.header.domain,
          traceId: event.header.traceId
        }
      });
      // 在后续里程碑中，这里会触发 DEP 监听器
      // 目前仅作为日志输出，验证流程打通
    },

    /**
     * 调试用：清空存储
     */
    clear() {
      this.events = [];
      localStorage.removeItem(STORAGE_KEY);
      console.log('[FactStore] BE_SAGADAT cleared.');
    }
  }
});
