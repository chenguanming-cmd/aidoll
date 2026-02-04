import { defineStore } from 'pinia';
// [Strict] 引入 API
import { CollectionDetailApi, CollectionItemDTO } from '@/U3_api/P_10/A_CollectionDetail';
import { LevelUpInputDC, type Prev, type Res } from '@/U9_domain/DC/LevelUpInputDC';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

export const useS10_1Store = defineStore('S_10_1', {
  state: () => ({
    // [FID_P10_001] 页面上下文
    pageContext: {
        characterId: '' as string,
        collectionType: 'Card' as 'Card' | 'Script' | 'Video'
    },

    // [FID_P10_002] 角色姓名
    characterName: '',

    // [FID_P10_003] 当前稀有度筛选 (All, Normal, Rare, S_Rare, SS_Rare)
    activeRarityFilter: 'All',

    // [FID_P10_004] 收藏品列表数据
    collectionItems: [] as CollectionItemDTO[],

    // [FID_P10_005] 加载状态
    isLoading: false,
    
    error: null as string | null,

    upgradeKey: '' as string,
    selectedMatIds: [] as number[],
    preview: null as Prev | null,
    lastCommit: null as Res | null,
    fxActive: false,
  }),

  actions: {
    // [Init] 初始化页面
    async initPage(characterId: string, type: 'Card' | 'Script' | 'Video') {
        this.pageContext.characterId = characterId || 'default_char';
        this.pageContext.collectionType = type || 'Card';
        // 重置筛选
        this.activeRarityFilter = 'All'; 
        await this.loadData();
    },

    async initLevelUp(key?: string) {
      const safeKey = String(key ?? this.pageContext.characterId ?? '').trim() || 'default_char';
      this.upgradeKey = safeKey;
      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();
      const s = sqlite.getStrategyCharState(safeKey);
      await LevelUpInputDC.initChar(safeKey, { lv: s.lv, exp: s.exp, attr: s.attr });
      this.preview = LevelUpInputDC.dc_levelup_sim(safeKey, { ids: this.selectedMatIds });
    },

    clearMats() {
      this.selectedMatIds = [];
      this.preview = LevelUpInputDC.dc_levelup_sim(this.upgradeKey || 'default_char', { ids: [] });
    },

    async toggleMatByItemId(itemId: string) {
      const idStr = String(itemId ?? '');
      const digits = idStr.match(/\d+/g);
      const matId = digits ? Number(digits.join('').slice(-5)) : 0;
      const safeMatId = Number.isFinite(matId) ? matId : 0;

      const next = new Set(this.selectedMatIds);
      if (next.has(safeMatId)) {
        next.delete(safeMatId);
      } else {
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();
        const rows = sqlite.query('SELECT qty FROM strategy_inventory WHERE mat_id = ? LIMIT 1', [safeMatId]);
        const qty = rows && rows.length ? Number(rows[0]?.qty ?? 0) | 0 : 0;
        if (qty <= 0) {
          try {
            const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
            (StoryRenderer as any).createToast?.('材料不足，无法选择该材料', 'warning');
          } catch { }
          return;
        }
        next.add(safeMatId);
      }
      this.selectedMatIds = Array.from(next);

      const key = this.upgradeKey || 'default_char';
      this.preview = LevelUpInputDC.dc_levelup_sim(key, { ids: this.selectedMatIds });
    },

    async commitLevelUp() {
      const key = this.upgradeKey || 'default_char';
      const traceId = `lvup-${Date.now()}`;
      TelemetryReporter.setTraceId(traceId);

      if (!LevelUpInputDC.isInPreview()) {
        try {
          const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
          (StoryRenderer as any).createToast?.('请先选择材料产生预览后再确认升级', 'warning');
        } catch { }
        return null;
      }

      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();

      const consume = sqlite.consumeStrategyMats(key, this.selectedMatIds, traceId);
      if (!consume.ok) {
        try {
          const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
          (StoryRenderer as any).createToast?.('材料不足，无法升级', 'warning');
        } catch { }
        return null;
      }

      const res = LevelUpInputDC.dc_levelup_commit(key);
      if (!res) {
        try {
          const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
          (StoryRenderer as any).createToast?.('升级提交失败，请重试', 'error');
        } catch { }
        return null;
      }

      res.consumed = consume.consumed;
      sqlite.setStrategyCharState(key, { lv: res.lv, exp: res.exp, attr: res.attr, pow: res.pow }, traceId);
      sqlite.run('INSERT INTO strategy_facts (type, key, trace_id, payload, created_at) VALUES (?, ?, ?, ?, ?)', [
        'FACT_LVUP',
        key,
        traceId,
        JSON.stringify({ lv: res.lv, exp: res.exp, pow: res.pow, consumed: consume.consumed }),
        Date.now(),
      ]);

      this.lastCommit = res;
      this.selectedMatIds = [];
      this.preview = LevelUpInputDC.dc_levelup_sim(key, { ids: [] });
      this.fxActive = true;
      setTimeout(() => {
        this.fxActive = false;
      }, 650);
      return res;
    },

    // [Action] 设置稀有度筛选 (事件编号 61: setRarity)
    async setRarity(rarity: string) {
        if (this.activeRarityFilter === rarity && !this.isLoading) return;
        this.activeRarityFilter = rarity;
        await this.loadData();
    },

    // [Internal] 加载数据
    async loadData() {
        this.isLoading = true;
        this.error = null;
        try {
            const res = await CollectionDetailApi.fetchDetail(
                this.pageContext.characterId,
                this.pageContext.collectionType,
                this.activeRarityFilter
            );
            this.characterName = res.characterName;
            this.collectionItems = res.items;
        } catch (e: any) {
            console.error('[S_10_1] Load failed', e);
            this.error = e.message || 'Error loading data';
            this.collectionItems = [];
        } finally {
            this.isLoading = false;
        }
    }
  }
});
