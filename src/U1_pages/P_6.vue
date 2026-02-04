<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="shake-wrap" :class="{ shake: isShaking }">
        <div v-if="showDebugPanel" class="debug-panel">
          <div>isLoggedIn: {{ snapshotStore.isLoggedIn ? '1' : '0' }}</div>
          <div>userId: {{ snapshotStore.userId || '-' }}</div>
          <div>configVer: {{ snapshotStore.configVer || '-' }}</div>
          <div>keychain: {{ snapshotStore.keychain ? 'ok' : '-' }}</div>
          <div>configSyncAt: {{ snapshotStore.lastConfigSyncAt || 0 }}</div>
          <div>keychainSyncAt: {{ snapshotStore.lastKeychainSyncAt || 0 }}</div>
          <div>chatInteractOk: {{ snapshotStore.lastChatInteractOk === null ? '-' : (snapshotStore.lastChatInteractOk ? '1' : '0') }}</div>
          <div>chatInteractAt: {{ snapshotStore.lastChatInteractAt || 0 }}</div>
          <div>chatLogOk: {{ snapshotStore.lastChatLogOk === null ? '-' : (snapshotStore.lastChatLogOk ? '1' : '0') }}</div>
          <div>chatLogAt: {{ snapshotStore.lastChatLogAt || 0 }}</div>
        </div>
        <P_6_C_46 :imageUrl="chatRoomBackground" />
        <div class="upper-shadow"></div>
        <div class="lower-shadow"></div>

        <P_99_C_31 :count="diamondCount" :style="diamondStyle" />
        <P_99_C_32 :count="energyCount" :style="energyStyle" />
        <P_99_C_33 :style="homeBtnStyle" />
        <P_6_C_50 :triggerTick="giftRainTick" :durationMs="2500" :density="28" :emojis="['💖','💋']" />

        <P_6_C_1 :characterData="characterData" direction="horizontal" :topPosition="topPosition" :transitionMs="250" />
        <P_6_C_4
          :affinityPercent="characterData.affinityPercent"
          :affinityGained="characterData.affinityGained"
          :topPosition="topPosition"
          :pulseTick="affinityPulseTick"
          @level-up="handleLevelUp"
          @affinity-reset="handleAffinityReset"
        />
        <P_6_C_8
          :giftPercent="characterData.giftPercent"
          :giftValueGained="characterData.giftGained"
          :topPosition="topPosition"
          @gift-full="onGiftFull"
        />

        <P_6_C_12 :messages="chatHistory" :isTyping="isCharacterReplying" />

        <div v-if="isLoading" class="loading-overlay">Loading...</div>
        <div v-if="error" class="error-message">{{ error }}</div>

        <P_6_C_18
          @sendMessage="handleSendMessage"
          @openMenu="handleOpenMenu"
          @openQuickReply="onRandomQuick"
          :giftPanelVisible="isGiftPanelVisible"
          @toggleGiftPanel="onToggleGiftPanel"
          :style="{ opacity: p6UiVisible.inputArea ? 1 : 0, pointerEvents: p6UiVisible.inputArea ? 'auto' : 'none' }"
          :randomBusy="isRandomBusy"
        />

        <P_6_C_23
          v-if="p6UiVisible.menuPanel"
          :visible="true"
          @closeMenu="handleCloseMenu"
          @openShare="handleOpenSharePanel"
          @openGifts="handleOpenGiftPanel"
          @openEmojis="handleOpenEmojiPanel"
        />

        <P_6_C_28
          v-else-if="p6UiVisible.quickReplyPanel"
          :visible="true"
          :options="quickReplyOptions"
          :disabled="quickPanelDisabled"
          :lastMessageType="lastMessageType"
          :rollTick="quickRollTick"
          @sendMessage="onQuickPanelSend"
          @close="handleCloseQuickReply"
        />

        <div v-if="p6UiVisible.giftBackdrop" class="backdrop-local" @click="handleCloseGiftPanel" />
        <P_6_C_32
          v-if="p6UiVisible.giftPanel"
          :visible="p6UiVisible.giftPanel"
          :gifts="giftData.gifts"
          :receivedGiftCount="giftData.receivedGiftCount"
          @sendGift="handleSendGift"
          @close="handleCloseGiftPanel"
        />

        <div v-if="p6UiVisible.emojiBackdrop" class="backdrop-local" @click="handleCloseEmojiPanel" />
        <transition name="p6-panel-slide">
          <P_6_C_44 v-if="p6UiVisible.emojiPanel" :emojis="emojiData" @selectEmoji="handleSelectEmoji" />
        </transition>

        <P_6_C_47 :triggerValue="characterData.affinityGained" :pulseTick="affinityPulseTick" :durationMs="500" />
        <P_6_C_48 :triggerTick="heartsTick" :partialTriggerTick="heartsTickSmall" :durationMs="2000" :fullScale="1" :partialScale="0.3" />
        <P_21_C_22 :fullscreen-target="'.page-container'" />
      </div>
    </div>

    <P_19 v-if="p6UiVisible.sharePanel" @close="handleCloseSharePanel" />
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, onBeforeUnmount, computed, type CSSProperties, watch } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';
import { createMeta } from '@/U9_domain/DC/command/PreloadCommand';
import { useUserStore } from '../U2_components/Global/P_1_C_7/P_1_C_7_U4_store';
import { ChatInputDC } from '@/U9_domain/DC/chat/ChatInputDC';
import { useSnapshotStore } from '@/U4_stores/S_Snapshot/SnapshotStore';

import P_6_C_1 from '../U2_components/P_6/P_6_C_1/P_6_C_1.vue';
import P_6_C_4 from '../U2_components/P_6/P_6_C_4/P_6_C_4.vue';
import P_6_C_8 from '../U2_components/P_6/P_6_C_8/P_6_C_8.vue';
import P_6_C_12 from '../U2_components/P_6/P_6_C_12/P_6_C_12.vue';
import P_6_C_18 from '../U2_components/P_6/P_6_C_18/P_6_C_18.vue';
import P_6_C_23 from '../U2_components/P_6/P_6_C_23/P_6_C_23.vue';
import P_6_C_28 from '../U2_components/P_6/P_6_C_28/P_6_C_28.vue';
import P_6_C_32 from '../U2_components/P_6/P_6_C_32/P_6_C_32.vue';
import P_6_C_44 from '../U2_components/P_6/P_6_C_44/P_6_C_44.vue';
import P_6_C_46 from '../U2_components/P_6/P_6_C_46/P_6_C_46.vue';
import P_6_C_47 from '../U2_components/P_6/P_6_C_47/P_6_C_47.vue';
import P_6_C_48 from '../U2_components/P_6/P_6_C_48/P_6_C_48.vue';
import P_6_C_50 from '../U2_components/P_6/P_6_C_50/P_6_C_50.vue';
import P_19 from '../U2_components/P_19/P_19.vue';
import P_21_C_22 from '@/U2_components/P_21/P_21_C_22/P_21_C_22.vue';
import P_99_C_31 from '../U2_components/P_99/P_99_C_31/P_99_C_31.vue';
import P_99_C_32 from '../U2_components/P_99/P_99_C_32/P_99_C_32.vue';
import P_99_C_33 from '../U2_components/P_99/P_99_C_33/P_99_C_33.vue';

/* ===== Domain 引擎（卡池） ===== */
import { runOnce as domainRunOnce } from '@/U9_domain/Chat/runOnce';

/* ===== 概率池/反馈表（U8_config） ===== */
import probabilityPool from '../U8_config/Chat/affinity_probability_pool.json';
import feedbackTable from '../U8_config/Chat/affinity_feedback_table.json';

/* ===== 玩家快捷语料 ===== */
import userChat01 from '@/U8_config/Chat/User/User_Chat01.json';
import userChat02 from '@/U8_config/Chat/User/User_Chat02.json';

/* ===== 兜底语料（B） & 进入聊天室主动语（Y） ===== */
import r02Fallback from '@/U8_config/Chat/R02/R02_Chat01.json';   // B
import activeY from '@/U8_config/Chat/R02/R02_Chat04.json';       // Y（进入房间时主动语）

import ChatValue from '@/U8_config/Chat_value.json';
const ROLE_ID_FALLBACK = 'R02';

const { pageStyle } = useViewportScaler(440, 956);
const userStore = useUserStore();
const snapshotStore = useSnapshotStore();
const showDebugPanel = ref(false);

/* 顶部信息条位置 */
const diamondCount = ref(9876);
const energyCount = ref(42);
const diamondPos = reactive({ left: '355px', top: '120px', width: '90px', height: '30px', zIndex: 50 });
const energyPos = reactive({ left: '355px', top: '155px', width: '90px', height: '30px', zIndex: 50 });
const homePos = reactive({ left: '360px', top: '65px', width: '60px', height: '25px', zIndex: 50 });
const diamondStyle = computed<CSSProperties>(() => ({ left: `${diamondPos.left} !important`, top: `${diamondPos.top} !important`, width: `${diamondPos.width} !important`, height: `${diamondPos.height} !important`, zIndex: diamondPos.zIndex as unknown as string }));
const energyStyle = computed<CSSProperties>(() => ({ left: `${energyPos.left} !important`, top: `${energyPos.top} !important`, width: `${energyPos.width} !important`, height: `${energyPos.height} !important`, zIndex: energyPos.zIndex as unknown as string }));
const homeBtnStyle = computed<CSSProperties>(() => ({ left: `${homePos.left} !important`, top: `${homePos.top} !important`, width: `${homePos.width} !important`, height: `${homePos.height} !important`, zIndex: homePos.zIndex as unknown as string }));

/* 页面状态 */
const isLoading = ref(false);
const error = ref('');
const uiMode = ref<'INPUT' | 'MENU' | 'QUICK_REPLY'>('INPUT');
const isSendingMessage = ref(false);
const isCharacterReplying = ref(false);
const topPosition = ref('650px');

const isSharePanelVisible = ref(false);
const isGiftPanelVisible = ref(false);
const isEmojiPanelVisible = ref(false);

const P6ExcelState = {
  P_6_S_1: 'P_6_S_1',
  P_6_S_2: 'P_6_S_2',
} as const;
type P6ExcelState = (typeof P6ExcelState)[keyof typeof P6ExcelState];

// 中文注解：P_6 的 Excel 状态编号（粗粒度），用于统一接入 v-if / props 的可见性控制
const p6State = ref<P6ExcelState>(P6ExcelState.P_6_S_1);

// 中文注解：P_6 组件可见性映射表（由 Excel 状态编号驱动）
const p6UiVisible = computed(() => {
  const inS1 = p6State.value === P6ExcelState.P_6_S_1;
  const inS2 = p6State.value === P6ExcelState.P_6_S_2;
  return {
    inputArea: inS1,
    menuPanel: inS2 && uiMode.value === 'MENU',
    quickReplyPanel: inS2 && uiMode.value === 'QUICK_REPLY',
    giftBackdrop: inS2 && isGiftPanelVisible.value,
    giftPanel: inS2 && isGiftPanelVisible.value,
    emojiBackdrop: inS2 && isEmojiPanelVisible.value,
    emojiPanel: inS2 && isEmojiPanelVisible.value,
    sharePanel: inS2 && isSharePanelVisible.value,
  };
});

function setP6State(next: P6ExcelState, opts?: { mode?: 'MENU' | 'QUICK_REPLY' }) {
  p6State.value = next;

  if (next === P6ExcelState.P_6_S_1) {
    uiMode.value = 'INPUT';
    topPosition.value = '650px';
    return;
  }

  const nextMode = opts?.mode;
  if (nextMode) {
    uiMode.value = nextMode;
    topPosition.value = nextMode === 'QUICK_REPLY' ? '530px' : '650px';
    return;
  }

  if (uiMode.value === 'INPUT') uiMode.value = 'MENU';
}

function enterP6OverlayState() {
  p6State.value = P6ExcelState.P_6_S_2;
}

function exitP6OverlayStateIfIdle() {
  if (uiMode.value !== 'INPUT') return;
  if (isSharePanelVisible.value) return;
  if (isGiftPanelVisible.value) return;
  if (isEmojiPanelVisible.value) return;
  p6State.value = P6ExcelState.P_6_S_1;
}

/* 动效驱动 */
const heartsTick = ref(0);
const heartsTickSmall = ref(0);
const affinityPulseTick = ref(0);
const giftRainTick = ref(0);

/* 给 P_6_C_28 的滚轮触发器 */
const quickRollTick = ref(0);

/* 快捷回复文案/控制 */
const quickReplyOptions = reactive<string[]>([]);
const quickPanelDisabled = ref(false);
const waitingReplyForQuickPanel = ref(false);
const isRandomBusy = ref(false);

/* 页抖动效果 */
const isShaking = ref(false);
function triggerPageShake(duration = 600) {
  if (isShaking.value) return;
  isShaking.value = true;
  window.setTimeout(() => (isShaking.value = false), duration);
}

type MessageType = 'user' | 'character';
type MessageContentType = 'text' | 'image' | 'sticker' | 'emoji';
interface IMessage {
  id: number;
  type: MessageType;
  contentType: MessageContentType;
  content: string;
  imageScale?: number;
  animatePop?: boolean;
}
interface IGift { id: string; name: string; price: number; affinityValue: number; imageUrl: string; }
interface IEmoji { id: string; url: string; }

/* 角色状态、聊天、礼物/emoji 数据 */
const characterData = reactive({ name: '', level: 5, affinityPercent: 0, affinityGained: 0, giftPercent: 0, giftGained: 0 });
const chatRoomBackground = ref('');
const chatHistory = ref<IMessage[]>([]);
const giftData = reactive<{ gifts: IGift[]; receivedGiftCount: number }>({ gifts: [], receivedGiftCount: 0 });
const emojiData = reactive<IEmoji[]>([]);

/* 最近一条消息类型（用于在角色回复后复原快捷按钮） */
const lastMessageType = computed<MessageType | undefined>(() => chatHistory.value[chatHistory.value.length - 1]?.type);

/* ---------- 工具：提取语料文本 ---------- */
function pickTextList(src: any): string[] {
  if (!src) return [];
  if (Array.isArray(src)) return src.filter(Boolean);
  if (Array.isArray(src.items)) return src.items.map((it: any) => it.text ?? it.content ?? it.value).filter(Boolean);
  if (Array.isArray(src.data)) return src.data.map((it: any) => it.text ?? it.content ?? it.value).filter(Boolean);
  return [];
}
const poolUser01 = pickTextList(userChat01);
const poolUser02 = pickTextList(userChat02);
const poolFallback = pickTextList(r02Fallback);
const poolActive = pickTextList(activeY);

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

const selectedRoleId = ref(ROLE_ID_FALLBACK);

function refreshQuickOptions() {
  // 修复：还原中文
  const a = poolUser01.length ? poolUser01[(Math.random() * poolUser01.length) | 0] : '你好';
  // 修复：还原中文并闭合字符串
  const b = poolUser02.length ? poolUser02[(Math.random() * poolUser02.length) | 0] : '向她点点头';
  quickReplyOptions.splice(0, quickReplyOptions.length, a, b);
}

/* 进入房间：只推送一次 Y 语料的主动问候 */
function pushActiveGreetingOnce() {
  const text = poolActive.length ? poolActive[(Math.random() * poolActive.length) | 0] : 'Hi~';
  if (chatHistory.value.length === 0) {
    pushMessage({ type: 'character', contentType: 'text', content: text });
  }
}

/* ---------- 概率池 / 反馈表 适配 ---------- */
type BaseParams = { S: number; X: number; M: number; Y: number; Z: number; B: number; E: number };
function getBaseParamsByLevel(level: number): BaseParams {
  const row = (probabilityPool as any)?.[String(level)];
  const S = Number(row?.S ?? 0), X = Number(row?.X ?? 0), M = Number(row?.M ?? 0), Y = Number(row?.Y ?? 0), Z = Number(row?.Z ?? 0), B = Number(row?.B ?? 0), E = Number(row?.E ?? 0);
  return { S, X, M, Y, Z, B, E };
}
function getKByAffinity(value: number): number {
  const table = (feedbackTable as any)['R02'] ?? (feedbackTable as any)[Object.keys(feedbackTable as any)[0]];
  if (Array.isArray(table)) {
    const hit = table.find((r: any) => {
      const [a, b] = String(r.affinity_range ?? '0-0').split('-').map(Number);
      return value >= a && value <= b;
    });
    return Number(hit?.K ?? 0);
  }
  return 0;
}

/* ====== 引擎调用适配（runOnce 的第二参是函数） ====== */
type EngineEvent =
  | { type: 'AI' | 'SaoHua' | 'FeiHua' | 'Passive' | 'ActiveChat'; text: string }
  | { type: 'Picture'; url: string }
  | { type: 'Emoji'; emoji: string }
  | { type: 'Interaction'; text: string };
type EngineOutput = { events: EngineEvent[] };

function adaptDomain(res: any): EngineOutput {
  if (Array.isArray(res?.events)) return { events: res.events as EngineEvent[] };
  const mats: any[] =
    (Array.isArray(res?.materials) && res.materials) ||
    (Array.isArray(res?.appended?.materials) && res.appended.materials) ||
    (Array.isArray(res?.messages) && res.messages) || [];
  if (mats.length) {
    const events: EngineEvent[] = mats.map((m: any) => {
      const t = m.type ?? m.kind;
      if (t === 'image')   return { type: 'Picture', url: m.url ?? m.src ?? m.text ?? '' };
      if (t === 'emoji' || t === 'sticker') return { type: 'Emoji', emoji: m.url ?? m.src ?? m.text ?? '' };
      if (t === 'AI')      return { type: 'AI', text: m.text ?? '' };
      if (t === 'Passive') return { type: 'Passive', text: m.text ?? '' };
      if (t === 'FeiHua')  return { type: 'FeiHua', text: m.text ?? '' };
      if (t === 'SaoHua')  return { type: 'SaoHua', text: m.text ?? '' };
      if (t === 'Interaction') return { type: 'Interaction', text: m.text ?? '' };
      return { type: 'ActiveChat', text: m.text ?? m.content ?? '' };
    });
    return { events };
  }
  return { events: [] };
}

async function runDomainOnce(userText: string): Promise<EngineOutput> {
  // 供引擎读取的“当前状态”
  const level = characterData.level;
  const affinityValue = characterData.affinityPercent;

  // ✅ 正确签名：第二参数为函数，返回 { level, value }
  const raw = await domainRunOnce(selectedRoleId.value, () => ({
    level,
    value: affinityValue,
  }));

  const res = adaptDomain(raw);

  // 兜底
  if (!res.events.length) {
    const text = poolFallback.length
      ? poolFallback[(Math.random() * poolFallback.length) | 0]
      // 修复：还原中文
      : '我听着呢，你继续说。';
    return { events: [{ type: 'ActiveChat', text }] };
  }
  return res;
}

/* ---------- 把引擎事件映射为页面消息 ---------- */
function pushMessage(m: Omit<IMessage, 'id'>) {
  chatHistory.value.push({ id: chatHistory.value.length + 1, ...m });
}
function materializeEngineEvents(out: EngineOutput) {
  for (const ev of out.events) {
    switch (ev.type) {
      case 'AI':
      case 'SaoHua':
      case 'FeiHua':
      case 'Passive':
      case 'ActiveChat':
      case 'Interaction':
        pushMessage({ type: 'character', contentType: 'text', content: (ev as any).text ?? '' });
        break;
      case 'Picture':
        pushMessage({ type: 'character', contentType: 'image', content: (ev as any).url, imageScale: 0.5 });
        break;
      case 'Emoji':
        pushMessage({ type: 'character', contentType: 'emoji', content: (ev as any).emoji });
        break;
    }
  }
}

/* ---------- 与数值系统联动的规则（礼物/消息消耗等） ---------- */
type Rule = { affinityDelta?: number; giftDelta?: number; diamondCost?: number; energyCost?: number };
type ChatCfg = { version: number; sendMessage: Rule; gifts: Record<string, Rule>; giftsById?: Record<string, Rule> };
// import ChatValue from '@/U8_config/Chat_value.json';
const CFG = ChatValue as ChatCfg;

const pendingAffOverflow = ref(0);
const pendingGiftOverflow = ref(0);

function applyRule(rule?: Rule) {
  const r = rule || {};
  const aff = r.affinityDelta ?? 0;
  const giv = r.giftDelta ?? 0;
  const dia = r.diamondCost ?? 0;
  const eng = r.energyCost ?? 0;

  if (aff) {
    const after = characterData.affinityPercent + aff;
    if (after >= 100) { characterData.affinityPercent = 100; pendingAffOverflow.value = after - 100; }
    else { characterData.affinityPercent = after; pendingAffOverflow.value = 0; }
    characterData.affinityGained = aff; affinityPulseTick.value++; if (characterData.affinityPercent < 100) heartsTickSmall.value++;
  }
  if (giv) {
    const after = characterData.giftPercent + giv;
    if (after >= 100) { characterData.giftPercent = 100; pendingGiftOverflow.value = after - 100; }
    else { characterData.giftPercent = after; pendingGiftOverflow.value = 0; }
    characterData.giftGained = giv; affinityPulseTick.value++; if (characterData.affinityPercent < 100) heartsTickSmall.value++;
  }
  diamondCount.value = Math.max(0, diamondCount.value - dia);
  energyCount.value = Math.max(0, energyCount.value - eng);
}

/* ---------- 级别/亲密溢出处理、动效 ---------- */
const handleLevelUp = () => {
  characterData.level += 1; heartsTick.value++; triggerPageShake(600);
  let carry = pendingAffOverflow.value; pendingAffOverflow.value = 0;
  while (carry >= 100) { characterData.level += 1; carry -= 100; }
  characterData.affinityPercent = Math.min(100, carry);
};
const handleAffinityReset = () => {
  if (pendingAffOverflow.value > 0) {
    let carry = pendingAffOverflow.value; pendingAffOverflow.value = 0;
    while (carry >= 100) { characterData.level += 1; carry -= 100; }
    characterData.affinityPercent = Math.min(100, carry);
  } else characterData.affinityPercent = 0;
};
const onGiftFull = () => {
  giftRainTick.value++;
  let carry = pendingGiftOverflow.value; pendingGiftOverflow.value = 0;
  while (carry >= 100) { carry -= 100; }
  characterData.giftPercent = Math.min(100, carry);
  characterData.giftGained = 0;
};

/* ---------- 发送消息 & 调用引擎 ---------- */
const CHARACTER_REPLY_DELAY = 200; // 引擎返回很快，留一点点过渡

const handleSendMessage = async (payload: { text: string }) => {
  isSendingMessage.value = true;

  // 1) 写入用户消息（P_6_C_12 会渲染到 P_6_C_14）
  pushMessage({ type: 'user', contentType: 'text', content: payload.text });

  // 2) 数值结算（发消息带来的心动/能量等变化）
  applyRule(CFG.sendMessage);

  // 3) 进入“打字中”
  isCharacterReplying.value = true;

  // 4) 调用 Domain/引擎（卡池互斥/非互斥概率 + 语料映射）
  try {
    let usedWasm = false;
    try {
      const ok = await ChatInputDC.dc_chat_send(selectedRoleId.value, payload.text);
      usedWasm = ok;
    } catch { }

    if (usedWasm) {
      await new Promise((r) => setTimeout(r, CHARACTER_REPLY_DELAY));

      const msgId = chatHistory.value.length + 1;
      const msg: IMessage = { id: msgId, type: 'character', contentType: 'text', content: '' };
      chatHistory.value.push(msg);
      const idx = chatHistory.value.length - 1;

      for await (const chunk of ChatInputDC.dc_chat_stream({ maxCharsPerStep: 6, stepDelayMs: 24, maxSteps: 2000 })) {
        msg.content += chunk;
        chatHistory.value.splice(idx, 1, { ...msg });
      }
      if (!msg.content || msg.content.trim().length === 0) {
        msg.content = poolFallback.length
          ? poolFallback[(Math.random() * poolFallback.length) | 0]
          : '我在，继续吧。';
        chatHistory.value.splice(idx, 1, { ...msg });
      }
    } else {
      const out = await runDomainOnce(payload.text);
      await new Promise((r) => setTimeout(r, CHARACTER_REPLY_DELAY));
      materializeEngineEvents(out);
    }
  } catch (e) {
    // 兜底一条
    const text = poolFallback.length ? poolFallback[(Math.random() * poolFallback.length) | 0] 
    // 修复：还原中文
    : '我在，继续吧。';
    pushMessage({ type: 'character', contentType: 'text', content: text });
  } finally {
    isCharacterReplying.value = false;
    isSendingMessage.value = false;
    // 清理显示的增量条
    window.setTimeout(() => { characterData.affinityGained = 0; characterData.giftGained = 0; }, 600);
    // 刷新下一轮快捷候选
    refreshQuickOptions();
  }
};

/* ---------- 顶部菜单/面板联动 ---------- */
// 中文注解：状态切换点 —— 从输入态进入菜单态
const handleOpenMenu = () => setP6State(P6ExcelState.P_6_S_2, { mode: 'MENU' });
// 中文注解：状态切换点 —— 从菜单态回到输入态
const handleCloseMenu = () => setP6State(P6ExcelState.P_6_S_1);
// 中文注解：状态切换点 —— 从输入态进入快捷回复态
const handleOpenQuickReply = () => setP6State(P6ExcelState.P_6_S_2, { mode: 'QUICK_REPLY' });
// 中文注解：状态切换点 —— 从快捷回复态回到输入态
const handleCloseQuickReply = () => setP6State(P6ExcelState.P_6_S_1);
const handleQuickReplySend = (payload: { text: string }) => { handleSendMessage(payload); };

const onQuickPanelSend = (payload: { text: string }) => {
  if (quickPanelDisabled.value) return;
  quickPanelDisabled.value = true; waitingReplyForQuickPanel.value = true;
  handleQuickReplySend(payload);
};
watch(isCharacterReplying, (now, old) => {
  if (old === true && now === false && waitingReplyForQuickPanel.value) {
    quickPanelDisabled.value = false; waitingReplyForQuickPanel.value = false;
  }
});

/* 随机快捷：显示面板 + 触发老虎机滚动 */
const onRandomQuick = () => {
  if (isRandomBusy.value) return;
  isRandomBusy.value = true;
  isGiftPanelVisible.value = false; isEmojiPanelVisible.value = false;

  setP6State(P6ExcelState.P_6_S_2, { mode: 'QUICK_REPLY' });
  quickRollTick.value++; // 触发 P_6_C_28 的文本滚轮
  setTimeout(() => (isRandomBusy.value = false), 300);
};

/* 分享/礼物/Emoji */
const handleOpenSharePanel = () => {
  enterP6OverlayState();
  isSharePanelVisible.value = true;
};
const handleCloseSharePanel = () => {
  isSharePanelVisible.value = false;
  exitP6OverlayStateIfIdle();
};
const handleOpenGiftPanel = () => {
  enterP6OverlayState();
  isGiftPanelVisible.value = true;
};
const handleCloseGiftPanel = () => {
  isGiftPanelVisible.value = false;
  exitP6OverlayStateIfIdle();
};
const handleOpenEmojiPanel = () => {
  enterP6OverlayState();
  isEmojiPanelVisible.value = true;
};
const handleCloseEmojiPanel = () => {
  isEmojiPanelVisible.value = false;
  exitP6OverlayStateIfIdle();
};

/* 发送礼物（存在校验，避免模板报错） */
const handleSendGift = (payload: { giftId?: string; imageUrl?: string }) => {
  isGiftPanelVisible.value = false;
  exitP6OverlayStateIfIdle();
  const gift =
    (payload.giftId ? giftData.gifts.find((g) => g.id === payload.giftId) : undefined) ||
    (payload.imageUrl ? { id: 'custom', name: 'custom', price: 0, affinityValue: 0, imageUrl: payload.imageUrl } : undefined);
  if (!gift?.imageUrl) return;

  pushMessage({ type: 'user', contentType: 'image', content: gift.imageUrl, imageScale: 0.33, animatePop: true });
  applyRule({ affinityDelta: gift.affinityValue || 0 });
  // 发送礼物后也触发一次角色自动回复（走同一管线）
  void replyAfterNonTextAction();
};

/* 选择表情：以 emoji 类型写入，P_6_C_13 会小尺寸显示 */
const handleSelectEmoji = (payload: { emojiId: string; emojiUrl: string }) => {
  pushMessage({ type: 'user', contentType: 'emoji', content: payload.emojiUrl });
  handleCloseEmojiPanel();
  // 发送非文本消息后也触发一次角色自动回复（走同一管线）
  void replyAfterNonTextAction();
};

const onToggleGiftPanel = (payload: { visible: boolean }) => {
  isGiftPanelVisible.value = payload.visible;
  if (payload.visible) enterP6OverlayState();
  else exitP6OverlayStateIfIdle();
};

/* ---------- 初始化 ---------- */
onMounted(() => {
  selectedRoleId.value = getQueryParam('characterId') || ROLE_ID_FALLBACK;
  showDebugPanel.value = getQueryParam('debug') === '1';
  try {
    // @ts-ignore
    (globalThis as any).__AIDOLL_SELECTED_ROLE_ID__ = selectedRoleId.value;
    localStorage.setItem('AIDOLL_CHAT_LAST_ROLE_ID', String(selectedRoleId.value || ''));
  } catch { }
  Object.assign(characterData, { name: 'Alicia', level: 1, affinityPercent: 50, affinityGained: 0, giftPercent: 50, giftGained: 0 });
  chatRoomBackground.value = '/static/images/P_6/P_6_E_45.png';
  chatHistory.value = [];
  // 进入聊天室推送一次主动语（Y：R02_Chat04）
  pushActiveGreetingOnce();

  try {
    void ChatInputDC.dc_select_char(selectedRoleId.value);
  } catch { }

  const ctx = getDefaultContext();
  ctx.selectedRoleId = selectedRoleId.value;
  dispatch('routeEnter', ctx, { pageCode: 'P_6' });

  Object.assign(giftData, {
    gifts: [
      { id: 'g1', name: 'Rose', price: 10, affinityValue: 5, imageUrl: '/static/images/P_6/P_6_E_35.png' },
      { id: 'g2', name: 'Chocolate', price: 20, affinityValue: 12, imageUrl: '/static/images/P_6/P_6_E_36.png' },
    ],
    receivedGiftCount: 42,
  });
  refreshQuickOptions();
});

onBeforeUnmount(() => {
  try {
    CommandExecutor.execute([
      {
        type: 'UNLOAD_PACK',
        packId: 'Pack_6',
        ...createMeta(1, true, 'P_6 onHide', 'leave_chat_cleanup')
      }
    ]);
  } catch { }
});

// 非文本行为（礼物/表情等）后的统一回复流程
async function replyAfterNonTextAction() {
  isCharacterReplying.value = true;
  try {
    let usedWasm = false;
    try {
      const ok = await ChatInputDC.dc_chat_send(selectedRoleId.value, '');
      usedWasm = ok;
    } catch { }
    if (usedWasm) {
      await new Promise((r) => setTimeout(r, CHARACTER_REPLY_DELAY));
      const msgId = chatHistory.value.length + 1;
      const msg: IMessage = { id: msgId, type: 'character', contentType: 'text', content: '' };
      chatHistory.value.push(msg);
      const idx = chatHistory.value.length - 1;
      for await (const chunk of ChatInputDC.dc_chat_stream({ maxCharsPerStep: 6, stepDelayMs: 24, maxSteps: 2000 })) {
        msg.content += chunk;
        chatHistory.value.splice(idx, 1, { ...msg });
      }
      if (!msg.content || msg.content.trim().length === 0) {
        msg.content = poolFallback.length
          ? poolFallback[(Math.random() * poolFallback.length) | 0]
          : '我在，继续吧。';
        chatHistory.value.splice(idx, 1, { ...msg });
      }
    } else {
      const out = await runDomainOnce('');
      await new Promise((r) => setTimeout(r, CHARACTER_REPLY_DELAY));
      materializeEngineEvents(out);
    }
  } catch {
    const text = poolFallback.length
      ? poolFallback[(Math.random() * poolFallback.length) | 0]
      : '我在，继续吧。';
    pushMessage({ type: 'character', contentType: 'text', content: text });
  } finally {
    isCharacterReplying.value = false;
  }
}
</script>


<style scoped>
.shake-wrap { position: absolute; inset: 0; width: 100%; height: 100%; transform-origin: center center; }
.page-container { width: 100vw; height: 100vh; display: flex; justify-content: center; align-items: center; background-color: #000; }
.content-wrapper { position: relative; width: 440px; height: 956px; overflow: hidden; transform: scale(1); }
.debug-panel { position: absolute; left: 10px; top: 10px; z-index: 999; background: rgba(0,0,0,0.65); color: #fff; font-size: 12px; line-height: 16px; padding: 8px; border-radius: 6px; pointer-events: none; white-space: nowrap; }
.upper-shadow, .lower-shadow { position: absolute; left: 0; width: 440px; height: 333px; z-index: 2; pointer-events: none; }
.upper-shadow { top: 0; background: linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%); }
.lower-shadow { top: 624px; background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%); }
.loading-overlay, .error-message { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; background-color: rgba(0,0,0,0.7); padding: 10px 20px; border-radius: 8px; z-index: 100; }
.error-message { color: #ffcccc; }
.backdrop-local { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-color: transparent; z-index: 3; }
@keyframes page-shake-rotate-only {
  0% { transform: rotate(0deg); }
  15% { transform: rotate(0.6deg); }
  30% { transform: rotate(-0.6deg); }
  45% { transform: rotate(0.5deg); }
  60% { transform: rotate(-0.5deg); }
  75% { transform: rotate(0.3deg); }
  90% { transform: rotate(-0.3deg); }
  100% { transform: rotate(0deg); }
}
.shake-wrap.shake { animation: page-shake-rotate-only 600ms ease-in-out; }
@media (prefers-reduced-motion: reduce) { .shake-wrap.shake { animation: none !important; } }

.p6-panel-slide-enter-from,
.p6-panel-slide-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
.p6-panel-slide-enter-to,
.p6-panel-slide-leave-from {
  transform: translateY(0);
  opacity: 1;
}
.p6-panel-slide-enter-active,
.p6-panel-slide-leave-active {
  transition: transform 420ms ease, opacity 420ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .p6-panel-slide-enter-active,
  .p6-panel-slide-leave-active {
    transition: none;
  }
}
</style>
