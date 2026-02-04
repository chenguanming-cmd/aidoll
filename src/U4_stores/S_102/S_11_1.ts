import { defineStore } from 'pinia';
// [Strict] 引入 API
import { ShowcaseApi, CollectibleData, InteractionItem } from '@/U3_api/P_11/A_Showcase';
import { SkinInputDC } from '@/U9_domain/DC/SkinInputDC';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';

export const useS11_1Store = defineStore('S_11_1', {
  state: () => ({
    // [FID_P11_001] 核心收藏品数据
    collectible: null as CollectibleData | null,
    
    // [FID_P11_002] 侧栏互动选项列表
    interactionItems: [] as InteractionItem[],
    
    isLoading: false,
    error: null as string | null,

    skinId: 1 as number,
    isSwitchingSkin: false,

    itemKey: '' as string,
  }),

  actions: {
    // [Init] 初始化页面数据 (Saga: loadShowcase)
    async loadShowcase(itemId: string) {
        this.isLoading = true;
        this.error = null;
        try {
            const key = String(itemId ?? '').trim() || 'default-item';
            this.itemKey = key;
            const sqlite = SqliteAdapter.getInstance();
            await sqlite.init();
            const active = sqlite.getStrategyActiveSkin(key);

            const [data, items] = await Promise.all([
                ShowcaseApi.fetchCollectible(itemId),
                ShowcaseApi.fetchInteractionItems()
            ]);
            this.skinId = Math.max(1, Number(active?.skinId ?? 1) | 0);
            const base = data.assetUrl.split('?')[0];
            this.collectible = {
              ...data,
              assetUrl: `${base}?skin=${this.skinId}&t=${Date.now()}`,
            };
            this.interactionItems = items;
        } catch (e: any) {
            console.error('[S_11_1] Load failed', e);
            this.error = e.message || 'Failed to load showcase';
        } finally {
            this.isLoading = false;
        }
    },

    async switchSkin(skinId: number) {
      if (this.isSwitchingSkin) return;
      this.isSwitchingSkin = true;
      this.error = null;
      try {
        const key = this.itemKey || 'default-item';
        const res = await SkinInputDC.dc_skin_switch({ id: skinId, key });
        if (!res.ok) {
          try {
            const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
            const msg =
              res.reason === 'NOT_OWNED'
                ? '该皮肤未解锁，无法穿戴'
                : (res.reason === 'LEVEL_LIMIT' ? '等级不足，无法穿戴该皮肤' : '换肤失败');
            (StoryRenderer as any).createToast?.(msg, 'warning');
          } catch { }
          return;
        }

        this.skinId = res.skinId;
        if (this.collectible) {
          const base = this.collectible.assetUrl.split('?')[0];
          this.collectible = {
            ...this.collectible,
            assetUrl: `${base}?skin=${res.skinId}&t=${Date.now()}`,
          };
        }
      } finally {
        this.isSwitchingSkin = false;
      }
    }
  }
});
