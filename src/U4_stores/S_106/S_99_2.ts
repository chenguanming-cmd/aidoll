// 文件路径: src/U4_stores/S_106/S_99_2.ts
// (全局资产 & 资产弹窗)

import { defineStore } from 'pinia';
import { API_GetUserAssets } from '@/U3_api/P_99/A_Assets';

const STORAGE_KEY = 'ASSETS_SIMULATION_V1';

export const useS99_2Store = defineStore('S_99_2', {
  state: () => ({
    // 全局资产数据 (供 P_99_C_30 使用)
    diamondCount: 0,
    energyCount: 0,
    vipLevel: 0,

    // 资产变动弹窗状态
    // [FID_P99_C11_001]
    assetToastVisible: false,
    // [FID_P99_C11_002]
    assetToastTitle: '',
    // [FID_P99_C11_003]
    assetToastImage: '',
    // [FID_P99_C11_004]
    assetToastDescription: '',
  }),

  actions: {
    persistAssets() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            diamondCount: Number(this.diamondCount ?? 0),
            energyCount: Number(this.energyCount ?? 0),
            vipLevel: Number(this.vipLevel ?? 0),
          })
        );
      } catch { }
    },

    recalcVipLevel() {
      const diamonds = Number(this.diamondCount ?? 0);
      if (!Number.isFinite(diamonds) || diamonds < 0) {
        this.vipLevel = 0;
        this.persistAssets();
        return;
      }
      this.vipLevel = Math.max(0, Math.floor(diamonds / 1000));
      this.persistAssets();
    },

    // 初始化获取资产
    async initAssets() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            const d = Number(parsed?.diamondCount ?? 0);
            const e = Number(parsed?.energyCount ?? 0);
            const v = Number(parsed?.vipLevel ?? 0);
            if (Number.isFinite(d) && Number.isFinite(e)) {
              this.diamondCount = d;
              this.energyCount = e;
              this.vipLevel = Number.isFinite(v) ? v : 0;
              return;
            }
          } catch { }
        }

        const data = await API_GetUserAssets();
        this.diamondCount = Number(data.diamondCount ?? 0);
        this.energyCount = Number(data.energyCount ?? 0);
        this.recalcVipLevel();
      } catch (error) {
        console.error('[Store S_99_2] Failed to fetch assets', error);
      }
    },

    // 触发资产变动弹窗 (Event 2)
    openAssetToast(type: 'diamond' | 'energy', amount: number, reason: string) {
      this.assetToastTitle = reason || 'Asset Update';
      this.assetToastDescription = `${amount > 0 ? '+' : ''}${amount} ${type === 'diamond' ? 'Diamonds' : 'Energy'}`;
      this.assetToastImage = type === 'diamond' ? '/static/images/P_99/P_99_E_51.svg' : '/static/images/P_99/P_99_E_19_1.png';
      this.assetToastVisible = true;

      // 本地更新数值 (实际项目中可能需要再次调用 API 确认)
      if (type === 'diamond') this.diamondCount = Math.max(0, Number(this.diamondCount) + Number(amount));
      if (type === 'energy') this.energyCount = Math.max(0, Number(this.energyCount) + Number(amount));
      if (type === 'diamond') this.recalcVipLevel();
      this.persistAssets();
    },

    closeAssetToast() {
      this.assetToastVisible = false;
    }
  }
});
