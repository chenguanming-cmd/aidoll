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

let tickerStarted = false;
let tickerOff: null | (() => void) = null;

export const useS99_10Store = defineStore('S_99_10', {
  state: () => ({
    mailUnread: 0,
    root: false,
    lastSyncAt: 0,
  }),

  actions: {
    startTicker() {
      if (tickerStarted) return;
      tickerStarted = true;

      this.syncOnce();

      let accum = 0;
      tickerOff = subscribe((dt) => {
        accum += dt;
        if (accum < 0.5) return;
        accum = 0;
        this.syncOnce();
      });
    },

    stopTicker() {
      if (tickerOff) tickerOff();
      tickerOff = null;
      tickerStarted = false;
    },

    syncOnce() {
      const mail = readMailUnread() >>> 0;
      const dot = RedDotInputDC.dc_reddot_sync({ mail });
      this.mailUnread = mail;
      this.root = !!dot.root;
      this.lastSyncAt = Date.now();
    },

    setMailUnread(unread: number) {
      const next = Number.isFinite(unread) ? Math.max(0, Math.floor(unread)) : 0;
      writeMailUnread(next);
      this.syncOnce();
    },

    clearMailUnread() {
      this.setMailUnread(0);
    },
  },
});

