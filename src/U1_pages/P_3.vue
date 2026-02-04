<template>
  <div class="page-container" @click="handleClick">
    <div 
      class="fade-overlay" 
      :class="{ 'active': uiStateStore.isPageFading }"
    ></div>

    <div class="background-animation-layer" :style="pageStyle">
      <P_3_C_25
        v-if="uiStateStore.storyImage.visible"
        :src="uiStateStore.storyImage.src"
        alt="背景图"
        media-type="image"
      />
    </div>

    <div class="content-wrapper" :style="pageStyle">
      <div :style="elementStyles.P_3_E_22"></div>
      <div :style="elementStyles.P_3_E_23"></div>

      <P_3_C_1 />
      <P_3_C_2 />
      <P_3_C_3 :visible="uiStateStore.chatButton.visible" />

      <P_3_C_4 
        :visible="uiStateStore.playerDialogue.visible"
        :dialogue="uiStateStore.playerDialogue.dialogue" 
      />
      <P_3_C_8 
        :visible="uiStateStore.heroineDialogue.visible"
        :dialogue="uiStateStore.heroineDialogue.dialogue" 
      />
      <P_3_C_12 
        :visible="uiStateStore.narratorDialogue.visible"
        :text="uiStateStore.narratorDialogue.text" 
      />
      <P_3_C_13 
        :visible="uiStateStore.antagonistDialogue.visible"
        :dialogue="uiStateStore.antagonistDialogue.dialogue" 
      />

      <P_3_C_17 :mode="autoplayStore.autoMode" @modeChange="autoplayStore.toggleAutoPlay" />
      
      <P_3_C_18
        :chapterName="storyDataStore.progressState.chapterName"
        :progress="storyDataStore.progressState.progress"
        @click="chapterSelectStore.openChapterScroll(true)"
      />

      <P_3_C_23
        v-if="storyController.isPlayerActionRequired && storyDataStore.currentCue"
        :text="storyDataStore.currentCue.text"
        :option-id="storyController.currentLineId"
        @select="storyController.confirmPlayerDialogue"
      />

      <P_3_C_21 v-if="uiStateStore.playerChoice.visible" />
      <P_3_C_38 v-if="uiStateStore.plotQuestion.visible" />
      
      <P_3_C_39 
        v-if="storyController.previewState.visible && storyController.previewState.data"
        :text="storyController.previewState.data.questionText"
      />

      <P_3_C_40 
        v-if="storyController.previewState.visible && getOption('A')"
        :optionData="getOption('A')"
        @click="storyController.confirmPreviewOption"
      />
      <P_3_C_41 
        v-if="storyController.previewState.visible && getOption('B')"
        :optionData="getOption('B')"
        @click="storyController.confirmPreviewOption"
      />

      <P_3_C_46
        v-if="storyController.hookQuestionState.visible && storyController.hookQuestionState.data"
        :text="storyController.hookQuestionState.data.question"
      />

      <P_3_C_47
        v-if="storyController.hookQuestionState.visible && getHookOption(0)"
        :optionData="getHookOption(0)"
        @optionSelected="storyController.confirmHookOption"
      />

      <P_3_C_48
        v-if="storyController.hookQuestionState.visible && getHookOption(1)"
        :optionData="getHookOption(1)"
        @optionSelected="storyController.confirmHookOption"
      />

      <P_3_C_49
        v-if="storyController.hookQuestionState.visible && getHookOption(2)"
        :optionData="getHookOption(2)"
        @optionSelected="storyController.confirmHookOption"
      />

      <P_3_C_30 v-if="uiStateStore.branchChoice.visible" />
      
      <P_3_C_33 />
      
      <P_3_C_34 v-if="chapterSelectStore.isChapterScrollVisible" /> 
      <P_3_C_35 v-if="chapterSelectStore.isChapterScrollVisible" @click="chapterSelectStore.confirmSelection" />

      <P_3_C_37 /> 
      <P_3_C_43 />
      <P_3_C_44 />
      <P_3_C_45 />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, reactive } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useViewportScaler } from '../U7_utils/Z_1';
import {
  useS2_1Store,
  useS104_UIStateStore,
  useS3_1Store,
  useS3_2Store,
  useS3_3Store
} from '@/U4_stores/S_104';
import { playParticleExplosion } from '../U7_utils/Animate/A0005';
import { unlockAudio } from '@/U7_utils/audioPlayer';

// 组件引入
import P_3_C_1  from '../U2_components/P_3/P_3_C_1/P_3_C_1.vue';
import P_3_C_2  from '../U2_components/P_3/P_3_C_2/P_3_C_2.vue';
import P_3_C_3  from '../U2_components/P_3/P_3_C_3/P_3_C_3.vue';
import P_3_C_4  from '../U2_components/P_3/P_3_C_4/P_3_C_4.vue';
import P_3_C_8  from '../U2_components/P_3/P_3_C_8/P_3_C_8.vue';
import P_3_C_12 from '../U2_components/P_3/P_3_C_12/P_3_C_12.vue';
import P_3_C_13 from '../U2_components/P_3/P_3_C_13/P_3_C_13.vue';
import P_3_C_17 from '../U2_components/P_3/P_3_C_17/P_3_C_17.vue';
import P_3_C_18 from '../U2_components/P_3/P_3_C_18/P_3_C_18.vue';
import P_3_C_21 from '../U2_components/P_3/P_3_C_21/P_3_C_21.vue';
import P_3_C_23 from '../U2_components/P_3/P_3_C_23/P_3_C_23.vue';
import P_3_C_25 from '../U2_components/P_3/P_3_C_25/P_3_C_25.vue';
import P_3_C_30 from '../U2_components/P_3/P_3_C_30/P_3_C_30.vue';
import P_3_C_33 from '../U2_components/P_3/P_3_C_33/P_3_C_33.vue';
import P_3_C_34 from '../U2_components/P_3/P_3_C_34/P_3_C_34.vue'; 
import P_3_C_35 from '../U2_components/P_3/P_3_C_35/P_3_C_35.vue';
import P_3_C_37 from '../U2_components/P_3/P_3_C_37/P_3_C_37.vue';
import P_3_C_38 from '../U2_components/P_3/P_3_C_38/P_3_C_38.vue';
import P_3_C_39 from '../U2_components/P_3/P_3_C_39/P_3_C_39.vue';
import P_3_C_40 from '../U2_components/P_3/P_3_C_40/P_3_C_40.vue';
import P_3_C_41 from '../U2_components/P_3/P_3_C_41/P_3_C_41.vue';
import P_3_C_43 from '../U2_components/P_3/P_3_C_43/P_3_C_43.vue';
import P_3_C_44 from '../U2_components/P_3/P_3_C_44/P_3_C_44.vue';
import P_3_C_45 from '../U2_components/P_3/P_3_C_45/P_3_C_45.vue';
// Hook 问题相关组件
import P_3_C_46 from '../U2_components/P_3/P_3_C_46/P_3_C_46.vue'; 
import P_3_C_47 from '../U2_components/P_3/P_3_C_47/P_3_C_47.vue';
import P_3_C_48 from '../U2_components/P_3/P_3_C_48/P_3_C_48.vue'; 
import P_3_C_49 from '../U2_components/P_3/P_3_C_49/P_3_C_49.vue'; 
import { BranchDispatchDC } from '@/U7_utils/P_3DC/BranchDispatchDC';
import { StoryInputDC } from '@/U9_domain/DC/StoryInputDC';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

const { pageStyle } = useViewportScaler(440, 956);
const storyDataStore = useS2_1Store();
const uiStateStore = useS104_UIStateStore();
const storyController = useS3_1Store();
const autoplayStore = useS3_2Store();
const chapterSelectStore = useS3_3Store();

function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const url = new URL(window.location.href);
    const v = url.searchParams.get(key);
    if (v !== null) return v;
  } catch { }
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex < 0) return null;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  return params.get(key);
}

function isEmbeddedMode(): boolean {
  return getQueryParam('embed') === '1';
}

function sanitizeForObserver(value: any, depth: number): any {
  if (value === null || value === undefined) return value;
  const t = typeof value;
  if (t === 'string') {
    if (value.length > 4000) return value.slice(0, 4000) + '…';
    return value;
  }
  if (t === 'number' || t === 'boolean') return value;
  if (t === 'bigint') return String(value);
  if (t === 'function') return '[Function]';
  if (t !== 'object') return String(value);

  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: typeof value.stack === 'string' ? value.stack.slice(0, 2000) : undefined,
    };
  }

  if (depth <= 0) return Array.isArray(value) ? '[Array]' : '[Object]';

  if (Array.isArray(value)) {
    const out = value.slice(0, 30).map((v) => sanitizeForObserver(v, depth - 1));
    if (value.length > 30) out.push(`…(${value.length - 30} more)`);
    return out;
  }

  const out: Record<string, any> = {};
  const keys = Object.keys(value).slice(0, 40);
  for (const k of keys) {
    if (/pass(word)?|token|secret|cookie|authorization/i.test(k)) continue;
    try {
      out[k] = sanitizeForObserver((value as any)[k], depth - 1);
    } catch {
      out[k] = '[Unreadable]';
    }
  }
  if (Object.keys(value).length > 40) out.__truncated__ = true;
  return out;
}

function formatConsoleTextFromSanitizedArgs(args: any[]): { text: string; textLine: string } {
  const parts: string[] = [];
  for (const a of args) {
    if (a === null || a === undefined) {
      parts.push(String(a));
      continue;
    }
    if (typeof a === 'string') {
      parts.push(a);
      continue;
    }
    try {
      parts.push(JSON.stringify(a, null, 2));
    } catch {
      try {
        parts.push(String(a));
      } catch {
        parts.push('[Unserializable]');
      }
    }
  }

  const text = parts.join('\n');
  const textLine = text.replace(/\s+/g, ' ').trim();
  return {
    text: text.length > 8000 ? text.slice(0, 8000) + '…' : text,
    textLine: textLine.length > 800 ? textLine.slice(0, 800) + '…' : textLine,
  };
}

function sendConsoleToObserver(level: string, args: any[]) {
  if (typeof window === 'undefined') return;
  if (!isEmbeddedMode()) return;
  if (!window.parent || window.parent === window) return;

  const status =
    level === 'error' ? 'failure' :
      level === 'warn' ? 'warning' :
        'success';

  try {
    const safeArgs = sanitizeForObserver(args, 6);
    const formatted = formatConsoleTextFromSanitizedArgs(Array.isArray(safeArgs) ? safeArgs : [safeArgs]);
    window.parent.postMessage(
      {
        __aidoll_observer__: true,
        kind: 'console',
        event: {
          ts: Date.now(),
          type: 'LOG',
          name: `console_${level}`,
          status,
          data: {
            level,
            args: safeArgs,
            text: formatted.text,
            textLine: formatted.textLine,
          },
          origin: 'console',
        }
      },
      '*'
    );
  } catch { }
}

function installConsoleForwarder() {
  if (typeof window === 'undefined') return () => { };
  if (!isEmbeddedMode()) return () => { };

  const original = {
    log: console.log.bind(console),
    info: console.info.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
    debug: (console.debug ? console.debug.bind(console) : console.log.bind(console)),
  };

  const wrap = (level: keyof typeof original) => {
    return (...args: any[]) => {
      original[level](...args);
      sendConsoleToObserver(level, args);
    };
  };

  console.log = wrap('log') as any;
  console.info = wrap('info') as any;
  console.warn = wrap('warn') as any;
  console.error = wrap('error') as any;
  console.debug = wrap('debug') as any;

  const onError = (event: ErrorEvent) => {
    sendConsoleToObserver('error', [event.message, event.error || { filename: event.filename, lineno: event.lineno, colno: event.colno }]);
  };
  const onRejection = (event: PromiseRejectionEvent) => {
    sendConsoleToObserver('error', ['unhandledrejection', event.reason]);
  };

  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);

  return () => {
    console.log = original.log as any;
    console.info = original.info as any;
    console.warn = original.warn as any;
    console.error = original.error as any;
    console.debug = original.debug as any;
    window.removeEventListener('error', onError);
    window.removeEventListener('unhandledrejection', onRejection);
  };
}

const currentCue = computed(() => {
  if (!storyController.currentLineId) return null;
  return storyDataStore.getCueById(storyController.currentLineId);
});

// 获取 Preview 选项 (红框)
const getOption = (optionId: string) => {
  const data = storyController.previewState.data;
  if (!data || !data.options) return null;
  return data.options.find((o: any) => o.id === optionId) || null;
};

// 【关键修正】获取 Hook 选项 (蓝框等)
// 逻辑：过滤掉 optionId 包含 'B' 的隐藏变体选项，只显示主选项
const getHookOption = (index: number) => {
    const data = storyController.hookQuestionState.data;
    if (!data || !data.options) return null;

    // 1. 过滤掉隐藏选项（ID 中包含 'B' 的项）
    const visibleOptions = data.options.filter((o: any) => {
        // 如果 optionId 是字符串且不包含 'B'，或者是数字，则认为是可见选项
        return !String(o.optionId).includes('B');
    });

    // 2. 按索引返回可见选项
    if (!visibleOptions[index]) return null;
    
    const opt = visibleOptions[index];
    return { id: opt.optionId, text: opt.text };
};

onLoad((options: any) => {
  uiStateStore.setPageFading(false);

  // 场景 1：携带指定章节 ID 启动 (深度链接或章节选择)
  if (options?.startLineId) {
    storyController.startGame(options.startLineId);
  } 
  // 场景 2：Store 中已有当前行 (正常播放中或从 P_2 加载完成进入)
  else if (storyController.currentLineId) {
    console.log('[P_3] 恢复播放，ID:', storyController.currentLineId);
    
    // 参数2: ignorePreview = true (忽略章节预告，防止旧章节红框残留)
    // 参数3: ignoreHook = false (不忽略 Hook，确保能显示 Hook 问题)
    storyController.advanceStory(storyController.currentLineId, true, false);
  } 
  // 场景 3：无状态进入 (P_1 -> P_2(通用加载) -> P_3)
  else {
    console.log('[P_3] 初始启动，无状态进入，默认为第一章，直接播放...');
    
    const defaultStartLine = 'A0100000101';
    
    // 确保清理残留 UI 状态
    storyController.clearInteractiveStates();
    
    // 直接播放，参数同上
    storyController.advanceStory(defaultStartLine, true, false);
  }
});

const handleClick = (event: MouseEvent) => {
  unlockAudio();
  playParticleExplosion(event.clientX, event.clientY);
  
  // [New] Trigger Next Step via Input DC
  // 传入 0 作为 stepId 的占位符，实际逻辑由 StoryController 内部状态决定
  StoryInputDC.dc_story_next(0);
};

const settleClearS05 = () => {
  BranchDispatchDC.dc_settle_submit({
    type: 'CLEAR_SCRIPT',
    scriptId: 'S05',
    clearS31: true
  });
};

const settleKillR06 = () => {
  BranchDispatchDC.dc_settle_submit({
    type: 'KILL_BOSS',
    bossId: 'R06'
  });
};

const settleJoinR02 = () => {
  BranchDispatchDC.dc_settle_submit({
    type: 'JOIN_GIRL',
    girlId: 'R02'
  });
};

const triggerTestBranch = () => {
  console.log('[P_3] Triggering Test Branch...');
  
  // 1. 设置分支状态
  uiStateStore.setBranchChoiceVisible(true);
  uiStateStore.setBranchChoiceData({
    question: '测试分支：请选择一个选项 (选项1需要属性 50)',
    options: [
      { lineId: 'TEST_OPTION_1', text: '选项 1 (需要属性 50)', jumpsTo: 'A0100000101' },
      { lineId: 'TEST_OPTION_2', text: '选项 2 (无要求)', jumpsTo: 'A0100000101' }
    ]
  });
};

const setTestAttr60 = async () => {
  console.log('[P_3] Setting Player Attribute to 60...');
  const { StoryWasmAdapter } = await import('@/U9_domain/DC/StoryWasmAdapter');
  const wasmAdapter = StoryWasmAdapter.getInstance();
  await wasmAdapter.init();
  wasmAdapter.setPlayerAttribute(60);
  
  // 显示提示
  const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
  (StoryRenderer as any).createToast('玩家属性已设置为 60', 'success');
};

const testPaySuccess = async () => {
  console.log('[P_3] Testing pay success (cost 30)...');
  const { StoryWasmAdapter } = await import('@/U9_domain/DC/StoryWasmAdapter');
  const wasm = StoryWasmAdapter.getInstance();
  await wasm.init();
  wasm.setPlayerGold(100);
  wasm.setFSMState(1);
  wasm.transitionToWaitPay();
  await StoryInputDC.dc_confirm_cost(30);
};

const testPayFail = async () => {
  console.log('[P_3] Testing pay fail (cost 200)...');
  const { StoryWasmAdapter } = await import('@/U9_domain/DC/StoryWasmAdapter');
  const wasm = StoryWasmAdapter.getInstance();
  await wasm.init();
  wasm.setPlayerGold(100);
  wasm.setFSMState(1);
  wasm.transitionToWaitPay();
  await StoryInputDC.dc_confirm_cost(200);
};

const setStaminaTo0 = async () => {
  const { useS99_2Store } = await import('@/U4_stores/S_106/S_99_2');
  const assetsStore = useS99_2Store();
  try { await assetsStore.initAssets(); } catch { }
  assetsStore.energyCount = 0;

  try {
    const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
    (StoryRenderer as any).createToast?.('体力已设置为 0', 'success');
  } catch { }
};

const clearUnlockMap = async () => {
  const { useStorySnapshotStore } = await import('@/U4_stores/S_Snapshot/StorySnapshotStore');
  const snapshotStore = useStorySnapshotStore();
  snapshotStore.unlock_map = {};

  try {
    const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
    (StoryRenderer as any).createToast?.('解锁信息已清空', 'success');
  } catch { }
};

const testInvalidChapter = async () => {
  const invalidId = 'INVALID';
  const ok = await StoryInputDC.dc_chapter_select(invalidId);
  try {
    const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
    (StoryRenderer as any).createToast?.(ok ? '非法章节测试：未被拦截（异常）' : '非法章节测试：已拦截', ok ? 'warning' : 'success');
  } catch { }
};

const testRedDotSync = async (payload?: any) => {
  let mail = 0;
  try {
    const pMail = payload?.mail;
    if (typeof pMail === 'number' && Number.isFinite(pMail)) {
      mail = Math.max(0, Math.floor(pMail));
      localStorage.setItem('MAIL_UNREAD', String(mail));
    } else {
      const raw = localStorage.getItem('MAIL_UNREAD');
      const current = Number(raw ?? '0');
      const next = current > 0 ? 0 : 3;
      mail = Math.max(0, Math.floor(Number.isFinite(next) ? next : 0));
      localStorage.setItem('MAIL_UNREAD', String(mail));
    }
  } catch { }

  try {
    const { RedDotInputDC } = await import('@/U9_domain/DC/RedDotInputDC');
    const dot = RedDotInputDC.dc_reddot_sync({ mail: mail >>> 0 });

    try {
      const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
      (StoryRenderer as any).createToast?.(
        `红点测试：mail=${mail} root=${dot.root ? '1' : '0'}`,
        dot.root ? 'success' : 'info'
      );
    } catch { }
  } catch { }
};

const testStrategyP10P11 = async () => {
  const traceBase = `obs-strategy-${Date.now()}`;
  const charKey = `obs_char_${Date.now()}`;
  const itemKey = `obs_item_${Date.now()}`;
  const matId = 1;
  const skinOkId = 2;
  const skinLockedId = 3;

  try {
    const { SqliteAdapter } = await import('@/U9_domain/DC/core/SqliteAdapter');
    const { LevelUpInputDC } = await import('@/U9_domain/DC/LevelUpInputDC');
    const { SkinInputDC } = await import('@/U9_domain/DC/SkinInputDC');
    const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');

    const sqlite = SqliteAdapter.getInstance();
    await sqlite.init();

    const invBeforeRows = sqlite.query('SELECT qty FROM strategy_inventory WHERE mat_id = ? LIMIT 1', [matId]);
    const invBefore = invBeforeRows && invBeforeRows.length ? Number(invBeforeRows[0]?.qty ?? 0) | 0 : 0;
    if (invBefore <= 0) {
      sqlite.run('INSERT OR REPLACE INTO strategy_inventory (mat_id, qty) VALUES (?, ?)', [matId, 1]);
    }

    const s0 = sqlite.getStrategyCharState(charKey);
    const lv = Math.max(8, Number(s0?.lv ?? 1) | 0);
    const exp = Math.max(0, Number(s0?.exp ?? 0) | 0);
    const attr0 = Math.max(1, Number(s0?.attr?.[0] ?? 10) | 0);
    const attr1 = Math.max(1, Number(s0?.attr?.[1] ?? 10) | 0);
    const attr2 = Math.max(1, Number(s0?.attr?.[2] ?? 100) | 0);
    const pow = attr0 * 2 + attr1 + Math.floor(attr2 / 10) + lv * 50;
    sqlite.setStrategyCharState(charKey, { lv, exp, attr: [attr0, attr1, attr2], pow }, `${traceBase}-seed`);
    await LevelUpInputDC.initChar(charKey, { lv, exp, attr: [attr0, attr1, attr2] });

    const prev = LevelUpInputDC.dc_levelup_sim(charKey, { ids: [matId] });
    const inPreview = LevelUpInputDC.isInPreview();
    if (!inPreview) {
      (StoryRenderer as any).createToast?.('策略自测失败：升级预览未进入 Preview 状态', 'error');
      return;
    }

    const consume = sqlite.consumeStrategyMats(charKey, [matId], `${traceBase}-consume`);
    if (!consume.ok) {
      (StoryRenderer as any).createToast?.('策略自测失败：SQL 扣材料失败（库存不足）', 'error');
      return;
    }

    const commit = LevelUpInputDC.dc_levelup_commit(charKey);
    if (!commit) {
      (StoryRenderer as any).createToast?.('策略自测失败：升级提交失败（WASM commit 返回空）', 'error');
      return;
    }
    sqlite.setStrategyCharState(charKey, { lv: commit.lv, exp: commit.exp, attr: commit.attr, pow: commit.pow }, `${traceBase}-state`);
    sqlite.run('INSERT INTO strategy_facts (type, key, trace_id, payload, created_at) VALUES (?, ?, ?, ?, ?)', [
      'FACT_LVUP',
      charKey,
      `${traceBase}-fact`,
      JSON.stringify({ lv: commit.lv, exp: commit.exp, pow: commit.pow, consumed: consume.consumed }),
      Date.now(),
    ]);

    const invAfterRows = sqlite.query('SELECT qty FROM strategy_inventory WHERE mat_id = ? LIMIT 1', [matId]);
    const invAfter = invAfterRows && invAfterRows.length ? Number(invAfterRows[0]?.qty ?? 0) | 0 : 0;

    const sItem0 = sqlite.getStrategyCharState(itemKey);
    const lvItem = Math.max(10, Number(sItem0?.lv ?? 1) | 0);
    const expItem = Math.max(0, Number(sItem0?.exp ?? 0) | 0);
    const a0Item = Math.max(1, Number(sItem0?.attr?.[0] ?? 10) | 0);
    const a1Item = Math.max(1, Number(sItem0?.attr?.[1] ?? 10) | 0);
    const a2Item = Math.max(1, Number(sItem0?.attr?.[2] ?? 100) | 0);
    const pItem = a0Item * 2 + a1Item + Math.floor(a2Item / 10) + lvItem * 50;
    sqlite.setStrategyCharState(itemKey, { lv: lvItem, exp: expItem, attr: [a0Item, a1Item, a2Item], pow: pItem }, `${traceBase}-item`);

    sqlite.run('UPDATE strategy_skin_rules SET unlocked = 1 WHERE skin_id = ?', [skinOkId]);
    sqlite.run('UPDATE strategy_skin_rules SET min_lv = 1 WHERE skin_id = ?', [skinOkId]);
    sqlite.run('UPDATE strategy_skin_rules SET unlocked = 0 WHERE skin_id = ?', [skinLockedId]);

    const skinOk = await SkinInputDC.dc_skin_switch({ id: skinOkId, key: itemKey });
    const skinLocked = await SkinInputDC.dc_skin_switch({ id: skinLockedId, key: itemKey });
    const active = sqlite.getStrategyActiveSkin(itemKey);

    const okAll =
      prev.pow >= 0 &&
      consume.ok === true &&
      commit.pow >= 0 &&
      invAfter === Math.max(0, (invBefore <= 0 ? 1 : invBefore) - 1) &&
      skinOk.ok === true &&
      active.skinId === skinOkId &&
      skinLocked.ok === false;

    if (okAll) {
      (StoryRenderer as any).createToast?.(
        `策略自测通过：升级 pow ${prev.pow}→${commit.pow}，库存 ${invBefore <= 0 ? 1 : invBefore}→${invAfter}，换肤=${active.skinId}`,
        'success'
      );
      return;
    }

    (StoryRenderer as any).createToast?.(
      `策略自测未完全通过：prevPow=${prev.pow} commitPow=${commit.pow} invAfter=${invAfter} skinOk=${skinOk.ok ? '1' : '0'} activeSkin=${active.skinId} skinLocked=${skinLocked.ok ? '1' : '0'}`,
      'warning'
    );
  } catch (e: any) {
    try {
      const { StoryRenderer } = await import('@/U9_domain/DC/StoryRenderer');
      (StoryRenderer as any).createToast?.(`策略自测异常：${e?.message ? String(e.message) : String(e)}`, 'error');
    } catch { }
  }
};

type ObserverCmdMessage = {
  __aidoll_observer_cmd__?: boolean;
  action?: string;
  payload?: any;
};

let uninstallConsoleForwarder: null | (() => void) = null;

function handleObserverCmd(e: MessageEvent) {
  const data = e.data as ObserverCmdMessage;
  if (!data || data.__aidoll_observer_cmd__ !== true) return;
  if (!data.action) return;

  // 观测平台的按钮 -> iframe 内页面执行（用于小白调试：不需要去点左侧画面）
  switch (data.action) {
    case 'settleClearS05':
      settleClearS05();
      break;
    case 'settleKillR06':
      settleKillR06();
      break;
    case 'settleJoinR02':
      settleJoinR02();
      break;
    case 'triggerTestBranch':
      triggerTestBranch();
      break;
    case 'setTestAttr60':
      void setTestAttr60();
      break;
    case 'testPaySuccess':
      void testPaySuccess();
      break;
    case 'testPayFail':
      void testPayFail();
      break;
    case 'setStaminaTo0':
      void setStaminaTo0();
      break;
    case 'clearUnlockMap':
      void clearUnlockMap();
      break;
    case 'testInvalidChapter':
      void testInvalidChapter();
      break;
    case 'testRedDotSync':
      void testRedDotSync(data.payload);
      break;
    case 'testStrategyP10P11':
      void testStrategyP10P11();
      break;
    default:
      break;
  }
}

onMounted(() => {
  // 中文注解：如果当前页面运行在 iframe 中，则启用控制台转发和指令监听
  // 说明：避免 embed 参数缺失时，观测平台按钮无法驱动页面执行
  const inIframe = typeof window !== 'undefined' && !!(window.parent && window.parent !== window);
  if (!inIframe) return;
  uninstallConsoleForwarder = installConsoleForwarder();
  window.addEventListener('message', handleObserverCmd);
});

onBeforeUnmount(() => {
  const inIframe = typeof window !== 'undefined' && !!(window.parent && window.parent !== window);
  if (!inIframe) return;
  window.removeEventListener('message', handleObserverCmd);
  try { uninstallConsoleForwarder?.(); } catch { }
  uninstallConsoleForwarder = null;
});

const elementStyles = reactive({
  P_3_E_22: {
    position: 'absolute' as const,
    left: '0px',
    top: '0px',
    width: '440px',
    height: '330px',
    background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%,rgba(0,0,0,0) 100%)',
    zIndex: 2,
  },
  P_3_E_23: {
    position: 'absolute' as const,
    left: '0px',
    top: '626px',
    width: '440px',
    height: '330px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,1) 100%)',
    zIndex: 2,
  },
});
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
}

.fade-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  z-index: 9999;
  opacity: 0;
  pointer-events: none;
  transition: opacity 1.5s ease-in-out;
}

.fade-overlay.active {
  opacity: 1;
  pointer-events: auto;
}

.background-animation-layer,
.content-wrapper {
  position: absolute;
  width: 440px;
  height: 956px;
  overflow: hidden;
}

.background-animation-layer {
  z-index: 1;
}

.content-wrapper {
  z-index: 2;
  background-color: transparent;
  pointer-events: none;
}

.content-wrapper > * {
  pointer-events: auto;
}
</style>
