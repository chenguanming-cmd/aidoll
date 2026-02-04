// 文件路径: src/U4_stores/S_106/S_99_7.ts
// (顶栏状态 & 导航控制)

import { defineStore } from 'pinia';
import { subscribe } from '@/U7_utils/scheduler';
import { RedDotInputDC } from '@/U9_domain/DC/RedDotInputDC';

function readMailUnread(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = localStorage.getItem('MAIL_UNREAD');
    const v = Number(raw ?? '0');
    return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0;
  } catch {
    return 0;
  }
}

function writeMailUnread(value: number) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('MAIL_UNREAD', String(Math.max(0, Math.floor(value))));
  } catch { }
}

let redDotTickerStarted = false;
let redDotTickerOff: null | (() => void) = null;

export const useS99_7Store = defineStore('S_99_7', {
  state: () => ({
    // [FID_P99_C30_003] 控制返回首页按钮显隐
    showHomeButton: false,
    mailUnread: 0,
    redDotRoot: false,
    redDotLastSyncAt: 0,
  }),

  actions: {
    /**
     * 检查当前路由，决定是否显示 Home 按钮
     * 逻辑：如果当前页面栈的最后一个页面不是 P_1 (首页)，则显示按钮
     */
    checkRouteStatus() {
      // 获取当前页面栈 (uni-app 特有 API)
      const pages = getCurrentPages();
      if (pages.length > 0) {
        const currentPage = pages[pages.length - 1];
        const currentRoute = currentPage.route || '';
        
        // 假设 P_1 的路由路径包含 'P_1'，具体需根据路由配置调整
        // 如果当前是 P_1，则隐藏按钮；否则显示
        this.showHomeButton = !currentRoute.includes('P_1');
        
        console.log(`[Store S_99_7] Current Route: ${currentRoute}, Show Home Button: ${this.showHomeButton}`);
      } else {
        this.showHomeButton = false;
      }
    },

    startRedDotTicker() {
      if (redDotTickerStarted) return;
      redDotTickerStarted = true;

      this.syncRedDotOnce();

      let accum = 0;
      redDotTickerOff = subscribe((dt) => {
        accum += dt;
        if (accum < 0.5) return;
        accum = 0;
        this.syncRedDotOnce();
      });
    },

    stopRedDotTicker() {
      if (redDotTickerOff) redDotTickerOff();
      redDotTickerOff = null;
      redDotTickerStarted = false;
    },

    syncRedDotOnce() {
      const mail = readMailUnread() >>> 0;
      const dot = RedDotInputDC.dc_reddot_sync({ mail });
      this.mailUnread = mail;
      this.redDotRoot = !!dot.root;
      this.redDotLastSyncAt = Date.now();
    },

    setMailUnread(unread: number) {
      const next = Number.isFinite(unread) ? Math.max(0, Math.floor(unread)) : 0;
      writeMailUnread(next);
      this.syncRedDotOnce();
    },

    clearMailUnread() {
      this.setMailUnread(0);
    },
  }
});
