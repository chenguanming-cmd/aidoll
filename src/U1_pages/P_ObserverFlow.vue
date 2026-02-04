<template>
  <div class="flow-page">
    <div class="flow-header">
      <div class="header-left">
        <h2 class="title">流程查看器</h2>
        <div class="subtitle">{{ headerSubtitle }}</div>
      </div>
      <div class="header-actions">
        <el-button size="small" type="primary" @click="goBack">返回</el-button>
      </div>
    </div>
    <div class="flow-body">
      <div class="obs-tabs">
        <button type="button" class="obs-tab" :data-active="tab === 'flow'" @click="tab = 'flow'">调用流程</button>
        <button type="button" class="obs-tab" :data-active="tab === 'chart'" @click="tab = 'chart'">流程图</button>
        <button type="button" class="obs-tab" :data-active="tab === 'ope'" @click="tab = 'ope'">门控图</button>
      </div>

      <div v-if="renderError" class="flow-error">{{ renderError }}</div>

      <div v-show="tab === 'flow'">
        <div class="mermaid-actions">
          <el-button size="small" @click="copyToClipboard(flowMermaidText)">复制流程代码</el-button>
        </div>
        <div class="flow-playbar">
          <el-button size="small" type="primary" @click="playFlow" :disabled="isPlaying || flowSteps.length===0">播放</el-button>
          <el-button size="small" @click="pauseFlow" :disabled="!isPlaying">暂停</el-button>
          <el-button size="small" @click="stepPrev" :disabled="flowSteps.length===0">上一步</el-button>
          <el-button size="small" @click="stepNext" :disabled="flowSteps.length===0">下一步</el-button>
          <el-button size="small" @click="resetFlow" :disabled="flowSteps.length===0">重置</el-button>
          <span class="playbar-info">步骤 {{ currentStepIndexDisplay }}/{{ flowSteps.length }}</span>
        </div>
        <div class="mermaid-preview" ref="flowSvgRef"></div>
        <pre class="mermaid-code">{{ flowMermaidText }}</pre>
      </div>

      <div v-show="tab === 'chart'">
        <div class="mermaid-actions">
          <el-button size="small" @click="copyToClipboard(flowchartMermaidText)">复制流程图代码</el-button>
        </div>
        <div class="flow-playbar">
          <el-button size="small" type="primary" @click="playFlow" :disabled="isPlaying || flowSteps.length===0">播放</el-button>
          <el-button size="small" @click="pauseFlow" :disabled="!isPlaying">暂停</el-button>
          <el-button size="small" @click="stepPrev" :disabled="flowSteps.length===0">上一步</el-button>
          <el-button size="small" @click="stepNext" :disabled="flowSteps.length===0">下一步</el-button>
          <el-button size="small" @click="resetFlow" :disabled="flowSteps.length===0">重置</el-button>
          <span class="playbar-info">步骤 {{ currentStepIndexDisplay }}/{{ flowSteps.length }}</span>
        </div>
        <div class="mermaid-preview" ref="flowchartSvgRef"></div>
        <pre class="mermaid-code">{{ flowchartMermaidText }}</pre>
      </div>

      <div v-show="tab === 'ope'">
        <div class="mermaid-actions">
          <el-button size="small" @click="copyToClipboard(opeMermaidText)">复制门控代码</el-button>
        </div>
        <div class="mermaid-preview" ref="opeSvgRef"></div>
        <pre class="mermaid-code">{{ opeMermaidText }}</pre>
      </div>
    </div>
  </div>
  <!-- 中文注解：本页面用于替代原弹窗，独立页面渲染流程/流程图/门控图，避免弹窗与调度刷新冲突 -->
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue';
import { onLoad } from '@dcloudio/uni-app';

// 中文注解：接收路由参数中的 action，用于生成对应流程图
const action = ref<string>('');
const headerSubtitle = computed(() => (action.value ? `动作：${actionLabel(action.value)}` : '未指定动作'));

// 中文注解：页签状态
const tab = ref<'flow' | 'chart' | 'ope'>('chart');
const renderError = ref('');

// 中文注解：Mermaid 文本与 SVG
const flowMermaidText = ref('');
const flowchartMermaidText = ref('');
const opeMermaidText = ref('');
const flowMermaidSvg = ref('');
const flowchartMermaidSvg = ref('');
const opeMermaidSvg = ref('');
const flowSvgRef = ref<HTMLElement | null>(null);
const flowchartSvgRef = ref<HTMLElement | null>(null);
const opeSvgRef = ref<HTMLElement | null>(null);

// 中文注解：高亮播放状态
type FlowStep = { from: string; to: string; label: string; fromLabel: string; toLabel: string };
const flowSteps = ref<FlowStep[]>([]);
const currentStepIndex = ref<number>(-1);
const isPlaying = ref(false);
let playTimer: number | null = null;
const currentStepIndexDisplay = computed(() => (currentStepIndex.value < 0 ? 0 : currentStepIndex.value + 1));

function actionLabel(a: string): string {
  switch (a) {
    case 'settleClearS05': return 'S05 通关结算';
    case 'settleKillR06': return '击杀 R06 结算';
    case 'settleJoinR02': return '加入 R02 结算';
    case 'triggerTestBranch': return '测试分支（属性要求 50）';
    case 'setTestAttr60': return '设置属性为 60';
    case 'testPaySuccess': return '测试支付成功（30）';
    case 'testPayFail': return '测试支付失败（200）';
    case 'testRedDotSync': return '测试红点同步（切换未读）';
    case 'setStaminaTo0': return '设置体力为 0';
    case 'clearUnlockMap': return '清空解锁信息';
    case 'testInvalidChapter': return '测试非法章节ID';
    case 'testProfileEdit': return '测试 P_12 改名（blur）';
    case 'testStrategyP10P11': return '一键自测（P_10 升级 + P_11 换肤）';
    case 'testRhythmP21M04': return '一键自测（P_21 音游 M_04）';
    default: return a;
  }
}

function copyToClipboard(text: string) {
  if (!text) return;
  try {
    navigator.clipboard.writeText(text);
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {}
  }
}

// 中文注解：页面返回
function goBack() { uni.navigateBack(); }

// ============ Mermaid 生成与渲染 ============
async function renderMermaidToSvg(code: string): Promise<string> {
  if (typeof window === 'undefined') return '';
  const m = await import('mermaid');
  const mermaid = (m as any).default ?? (m as any);
  try { mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' }); } catch {}
  const id = `m_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const res = await mermaid.render(id, code);
  return res?.svg ?? '';
}

function buildFlowMermaid(a: string): string {
  // 复用 P_Observer 的生成规则（简化版）
  const title = actionLabel(a);
  if (a === 'testStrategyP10P11') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant SQL as SqliteAdapter', 'participant LU as LevelUpInputDC',
      'participant SK as SkinInputDC', 'participant WASM as preload_engine.wasm',
      'participant R as StoryRenderer', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>SQL: init()/准备数据',
      'I->>LU: initChar(key)', 'LU->>WASM: sim 写入/读回',
      'I->>SQL: 扣材料', 'I->>LU: commit', 'LU->>WASM: commit 写入/读回',
      'I->>SQL: 落库等级/战力', 'I->>SK: dc_skin_switch', 'SK->>WASM: switch 写入/读回',
      'SK->>SQL: 落库皮肤', 'I->>R: Toast', 'R->>T: report', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'testProfileEdit') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_12(iframe)',
      'participant S as S_12_1(Store)', 'participant DC as ProfileInputDC',
      'participant F as FactStore', 'participant API as UserProfileApi', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action,{name})', 'I->>S: enterEdit()/set editableUsername',
      'S->>DC: dc_profile_edit(name)', 'DC->>F: append(FACT_EDIT)(仅 ok)',
      'F->>T: report(fact_append/publish)', 'DC->>T: report(dc_profile_edit)', 'S->>API: updateUsername(name)'
    ].join('\n');
  }
  if (a === 'testRhythmP21M04') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_21(iframe)',
      'participant UI as S_108(Store)', 'participant DC as RhythmInputDC',
      'participant WASM as preload_engine.wasm', 'participant SQL as SqliteAdapter',
      'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>UI: reset/start',
      'UI->>DC: initBeatmap/start', 'DC->>WASM: m04_init/m04_start',
      'I->>UI: tick/hit', 'UI->>DC: m04_tick/m04_input_hit', 'DC->>WASM: 写入/读回',
      'DC->>SQL: writeRhythmRun', 'SQL->>T: report(sql_trace)', 'DC->>T: report(dc_m04_*)', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'testRedDotSync') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant DC as RedDotInputDC', 'participant F as FactStore', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>DC: dc_reddot_sync(Counts{mail})',
      'DC->>F: append(FACT_DOT)(仅变化时)', 'F->>T: report(fact_append/publish)', 'DC->>T: report(dc_reddot_sync)', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'settleClearS05' || a === 'settleKillR06' || a === 'settleJoinR02') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant DC as BranchDispatchDC', 'participant F as FactStore', 'participant T as TelemetryReporter',
      'participant SQL as SqliteAdapter', 'participant V as VoucherStore',
      'Obs->>I: postMessage(action)', 'I->>DC: dc_settle_submit(payload)',
      'DC->>F: append(FACT_STATEWRITE_COMMIT)', 'F->>T: report(fact_append/publish)',
      'DC->>SQL: writeJoin/writeKill/writeClear', 'SQL->>T: report(sql_trace)', 'DC->>V: append(VCH_...)', 'V->>T: report(voucher_append)'
    ].join('\n');
  }
  if (a === 'testPaySuccess' || a === 'testPayFail') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant WASM as StoryWasmAdapter', 'participant DC as StoryInputDC',
      'participant S as S_3_1(Store)', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>WASM: init()/setPlayerGold(100)',
      'WASM-->>WASM: transitionToWaitPay()', 'I->>DC: dc_confirm_cost(cost)',
      'DC->>S: confirmCost(根据 FSM)', 'S->>T: report(telemetry)', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'setTestAttr60') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant WASM as StoryWasmAdapter', 'participant R as StoryRenderer', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>WASM: init()', 'WASM-->>WASM: setPlayerAttribute(60)',
      'I->>R: createToast("玩家属性已设置为 60")', 'R->>T: report(telemetry)', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'triggerTestBranch') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant UI as UIStateStore', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>UI: setBranchChoiceVisible(true)', 'I->>UI: setBranchChoiceData(...)',
      'UI->>T: report(telemetry)', 'T-->>Obs: postMessage'
    ].join('\n');
  }
  if (a === 'setStaminaTo0') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant S as S_99_2(Store)', 'participant R as StoryRenderer',
      'Obs->>I: postMessage(action)', 'I->>S: initAssets()', 'S-->>S: energyCount=0', 'I->>R: createToast("体力已设置为 0")'
    ].join('\n');
  }
  if (a === 'clearUnlockMap') {
    return [
      'sequenceDiagram', `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
      'participant SS as StorySnapshotStore', 'participant R as StoryRenderer', 'participant T as TelemetryReporter',
      'Obs->>I: postMessage(action)', 'I->>SS: unlock_map = {}', 'I->>R: createToast("解锁信息已清空")', 'R->>T: report(telemetry)'
    ].join('\n');
  }
  return [
    'sequenceDiagram', `title ${title} - 调用流程`,
    'participant Obs as P_Observer(按钮)', 'participant I as P_3(iframe)',
    'participant DC as StoryInputDC', 'participant S as S_3_1(Store)', 'participant T as TelemetryReporter',
    'Obs->>I: postMessage(action)', 'I->>DC: dc_story_next(0)', 'DC->>S: handleUserNext()', 'S->>T: report(telemetry)'
  ].join('\n');
}

function buildFlowchartMermaid(a: string): string {
  const title = actionLabel(a);
  const base = [
    "%%{init: {'theme': 'base', 'themeVariables': { 'background': '#ffffff', 'primaryColor': '#ffffff', 'lineColor': '#60a5fa', 'textColor': '#111827'}}}%%",
    'flowchart LR', '', 'classDef trigger fill:#ffffff,stroke:#ff6600,color:#ff6600,stroke-width:2px;',
    'classDef dc fill:#e6f3ff,stroke:#0066cc,color:#333333,stroke-width:2px;',
    'classDef store fill:#e3d4f5,stroke:#a486c9,color:#333333,stroke-width:2px;',
    'classDef infra fill:#fff8e1,stroke:#b38600,color:#333333,stroke-width:2px;',
    'classDef endstate fill:#e6ffe6,stroke:#006600,color:#333333,stroke-width:2px;',
    'linkStyle default stroke:#60a5fa,stroke-width:2px;', '',
    `subgraph OBS["P_Observer（观测平台）"]`, 'direction TB', `OBS_BTN["点击：${title}"]:::trigger`, 'end', '',
    `subgraph IFRAME["页面（iframe 内）"]`, 'direction TB', 'IF_POST["postMessage(action)"]:::infra', 'end', '',
  ];
  if (a === 'testPaySuccess' || a === 'testPayFail') {
    return [
      ...base, 'WASM["StoryWasmAdapter"]:::infra', 'DC_STORY["StoryInputDC"]:::dc', 'S_STORY["S_3_1(Store)"]:::store', 'T_TEL["TelemetryReporter"]:::infra', 'END_OK(("完成")):::endstate', '',
      'OBS_BTN -- "1. 点击" --> IF_POST', 'IF_POST -- "2. init()/setPlayerGold(100)" --> WASM',
      'WASM -- "3. transitionToWaitPay()" --> WASM', 'IF_POST -- "4. dc_confirm_cost(cost)" --> DC_STORY',
      'DC_STORY -- "5. confirmCost(根据 FSM)" --> S_STORY', 'S_STORY -- "6. report(telemetry)" --> T_TEL', 'T_TEL -- "7. postMessage(telemetry)" --> OBS_BTN', 'OBS_BTN --> END_OK',
    ].join('\n');
  }
  // 其余分支略（可根据需要继续完善）
  return base.concat(['END_OK(("完成")):::endstate', 'OBS_BTN --> END_OK']).join('\n');
}

function getOpeMermaidText(): string {
  // @ts-ignore
  const dcm = (globalThis as any).DCM;
  if (dcm && dcm.sql && typeof dcm.sql.exportMermaid === 'function') {
    try {
      const out = dcm.sql.exportMermaid();
      if (typeof out === 'string' && out.trim()) return out;
    } catch {}
  }
  return 'graph TD\nE[DCM 未就绪或 exportMermaid 不可用]';
}

// ============ 高亮逻辑 ============
function prepareFlowHighlight(code: string) {
  if (/^\s*sequenceDiagram\b/m.test(code)) {
    const pmap = parseParticipants(code);
    flowSteps.value = parseSteps(code, pmap);
  } else {
    const nodeLabelMap = parseFlowchartNodes(code);
    flowSteps.value = parseFlowchartSteps(code, nodeLabelMap);
  }
  currentStepIndex.value = -1;
  highlightReset();
}

function parseParticipants(code: string): Record<string, string> {
  const map: Record<string, string> = {};
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    const m = /^participant\s+([A-Za-z0-9_]+)\s+as\s+(.+)$/.exec(t);
    if (m) { map[m[1].trim()] = m[2].trim(); continue; }
    const m2 = /^participant\s+(.+)$/.exec(t);
    if (m2) { const label = m2[1].trim(); map[label] = label; }
  }
  return map;
}

function parseSteps(code: string, pmap: Record<string, string>): FlowStep[] {
  const out: FlowStep[] = [];
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    const m = /^([A-Za-z0-9_]+)\s*-\S*>\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/.exec(t);
    if (!m) continue;
    const from = m[1].trim(); const to = m[2].trim(); const label = m[3].trim();
    out.push({ from, to, label, fromLabel: pmap[from] ?? from, toLabel: pmap[to] ?? to });
  }
  return out;
}

function parseFlowchartNodes(code: string): Record<string, string> {
  const map: Record<string, string> = {};
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('graph ') || t.startsWith('flowchart ')) continue;
    if (t.startsWith('classDef ') || t.startsWith('class ') || t.startsWith('style ')) continue;
    const m = /^([A-Za-z0-9_]+)\s*(\(\([^)]*\)\)|\[[^\]]*\]|\([^)]*\)|\{[^}]*\})/.exec(t);
    if (!m) continue;
    const id = m[1].trim(); let label = m[2].trim();
    label = label.replace(/^\(\(/, '').replace(/\)\)$/, '').replace(/^\[/, '').replace(/\]$/, '');
    label = label.replace(/^\(/, '').replace(/\)$/, '').replace(/^\{/, '').replace(/\}$/, '').trim();
    if ((label.startsWith('"') && label.endsWith('"')) || (label.startsWith("'") && label.endsWith("'"))) {
      label = label.slice(1, -1).trim();
    }
    if (!label) continue;
    map[id] = label;
  }
  return map;
}

type EdgeFindResult = { edgePath: Element | null; edgeLabel: Element | null };
function parseFlowchartSteps(code: string, nodeLabelMap: Record<string, string>): FlowStep[] {
  const out: FlowStep[] = [];
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    const m1 = /^([A-Za-z0-9_]+)\s*--\s*"([^"]+)"\s*-->\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (m1) {
      const from = m1[1].trim(); const label = m1[2].trim(); const to = m1[3].trim();
      out.push({ from, to, label, fromLabel: nodeLabelMap[from] ?? from, toLabel: nodeLabelMap[to] ?? to });
      continue;
    }
    const mPipe = /^([A-Za-z0-9_]+)\s*-+>\s*\|\s*([^|]+?)\s*\|\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (mPipe) {
      const from = mPipe[1].trim(); const label = mPipe[2].trim(); const to = mPipe[3].trim();
      out.push({ from, to, label, fromLabel: nodeLabelMap[from] ?? from, toLabel: nodeLabelMap[to] ?? to });
      continue;
    }
    const m2 = /^([A-Za-z0-9_]+)\s*-->\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (m2) {
      const from = m2[1].trim(); const to = m2[2].trim();
      out.push({ from, to, label: '', fromLabel: nodeLabelMap[from] ?? from, toLabel: nodeLabelMap[to] ?? to });
      continue;
    }
  }
  return out;
}

function highlightReset() {
  const roots: Element[] = [];
  const r1 = flowSvgRef.value?.querySelector('svg');
  const r2 = flowchartSvgRef.value?.querySelector('svg');
  if (r1) roots.push(r1); if (r2) roots.push(r2);
  for (const root of roots) {
    root.querySelectorAll('.aidoll-highlight-edge').forEach(el => el.classList.remove('aidoll-highlight-edge'));
    root.querySelectorAll('.aidoll-highlight-node').forEach(el => el.classList.remove('aidoll-highlight-node'));
    root.querySelectorAll('[data-aidoll-prev-style]').forEach(el => {
      const prev = (el as any)?.dataset?.aidollPrevStyle;
      if (typeof prev === 'string' && prev) { el.setAttribute('style', prev); } else { el.removeAttribute('style'); }
      try { delete (el as any).dataset.aidollPrevStyle; } catch {}
    });
  }
}

function getActiveSvgRoot(): Element | null {
  if (tab.value === 'flow') return flowSvgRef.value?.querySelector('svg') ?? null;
  if (tab.value === 'chart') return flowchartSvgRef.value?.querySelector('svg') ?? null;
  return null;
}

function highlightStep(idx: number) {
  const root = getActiveSvgRoot();
  if (!root) return;
  highlightReset();
  if (idx < 0 || idx >= flowSteps.value.length) return;
  const step = flowSteps.value[idx];

  const rememberAndSet = (el: Element, key: string, value: string) => {
    const anyEl = el as any;
    if (anyEl?.dataset && anyEl.dataset.aidollPrevStyle === undefined) {
      anyEl.dataset.aidollPrevStyle = el.getAttribute('style') || '';
    }
    try { (el as any).style?.setProperty?.(key, value, 'important'); } catch {}
  };
  const css = typeof window === 'undefined' ? null : getComputedStyle(document.documentElement);
  const edgeStroke = (css?.getPropertyValue('--obs-hl-edge') ?? '').trim() || '#ffd54f';
  const edgeText = (css?.getPropertyValue('--obs-hl-edge-text') ?? '').trim() || '#ffe082';
  const edgeShadow = (css?.getPropertyValue('--obs-hl-edge-shadow') ?? '').trim() || 'rgba(255, 213, 79, 0.9)';
  const nodeStroke = (css?.getPropertyValue('--obs-hl-node') ?? '').trim() || '#64b5f6';
  const nodeText = (css?.getPropertyValue('--obs-hl-node-text') ?? '').trim() || '#90caf9';
  const nodeShadow = (css?.getPropertyValue('--obs-hl-node-shadow') ?? '').trim() || 'rgba(100, 181, 246, 0.95)';
  const nodeFill = (css?.getPropertyValue('--obs-hl-node-fill') ?? '').trim() || 'rgba(100, 181, 246, 0.18)';

  const applyEdgeHighlight = (scope: Element) => {
    scope.classList.add('aidoll-highlight-edge');
    scope.querySelectorAll('path, line, polygon').forEach(el => {
      rememberAndSet(el, 'stroke', edgeStroke);
      rememberAndSet(el, 'stroke-width', '3px');
      rememberAndSet(el, 'fill', edgeStroke);
      rememberAndSet(el, 'filter', `drop-shadow(0 0 6px ${edgeShadow})`);
    });
    scope.querySelectorAll('text').forEach(el => {
      rememberAndSet(el, 'fill', edgeText);
      rememberAndSet(el, 'font-weight', '700');
      rememberAndSet(el, 'filter', `drop-shadow(0 0 6px ${edgeShadow})`);
    });
    const tag = scope.tagName.toLowerCase();
    if (tag === 'path' || tag === 'line' || tag === 'polygon') {
      rememberAndSet(scope, 'stroke', edgeStroke);
      rememberAndSet(scope, 'stroke-width', '3px');
      rememberAndSet(scope, 'fill', edgeStroke);
      rememberAndSet(scope, 'filter', `drop-shadow(0 0 6px ${edgeShadow})`);
    }
    if (tag === 'text' || tag === 'tspan') {
      rememberAndSet(scope, 'fill', edgeText);
      rememberAndSet(scope, 'font-weight', '700');
      rememberAndSet(scope, 'filter', `drop-shadow(0 0 6px ${edgeShadow})`);
    }
  };

  const applyNodeHighlight = (scope: Element) => {
    scope.classList.add('aidoll-highlight-node');
    scope.querySelectorAll('rect, polygon, path, ellipse, circle').forEach(el => {
      rememberAndSet(el, 'stroke', nodeStroke);
      rememberAndSet(el, 'stroke-width', '4px');
      rememberAndSet(el, 'fill', nodeFill);
      rememberAndSet(el, 'filter', `drop-shadow(0 0 8px ${nodeShadow})`);
    });
    scope.querySelectorAll('text').forEach(el => {
      rememberAndSet(el, 'fill', nodeText);
      rememberAndSet(el, 'font-weight', '700');
      rememberAndSet(el, 'filter', `drop-shadow(0 0 8px ${nodeShadow})`);
    });
  };

  const normalizeText = (s: string) => s.replace(/\s+/g, ' ').trim();
  if (tab.value === 'chart') {
    const nodeGroups = Array.from(root.querySelectorAll('g.node'));
    const targetNodeLabels = new Set([normalizeText(step.fromLabel), normalizeText(step.toLabel)]);
    for (const g of nodeGroups) {
      const t = g.querySelector('text');
      if (!t) continue;
      const content = normalizeText(t.textContent ?? '');
      if (!targetNodeLabels.has(content)) continue;
      applyNodeHighlight(g);
    }
  } else {
    // 中文注解：sequenceDiagram 的 message 高亮，按文本或索引粗略匹配
    const textEls = Array.from(root.querySelectorAll('text'));
    for (const t of textEls) {
      const content = normalizeText(t.textContent ?? '');
      if (content.includes(normalizeText(step.label))) {
        applyEdgeHighlight(t);
        break;
      }
    }
  }
}

function stepNext() {
  const nextIdx = Math.min(flowSteps.value.length - 1, currentStepIndex.value + 1);
  currentStepIndex.value = nextIdx;
  highlightStep(nextIdx);
}
function stepPrev() {
  const prevIdx = Math.max(-1, currentStepIndex.value - 1);
  currentStepIndex.value = prevIdx;
  if (prevIdx >= 0) highlightStep(prevIdx); else highlightReset();
}
function resetFlow() {
  isPlaying.value = false;
  if (playTimer !== null) { clearInterval(playTimer); playTimer = null; }
  currentStepIndex.value = -1;
  highlightReset();
}
function playFlow() {
  if (isPlaying.value || flowSteps.value.length === 0) return;
  isPlaying.value = true;
  if (currentStepIndex.value < 0) { stepNext(); } else { highlightStep(currentStepIndex.value); }
  playTimer = window.setInterval(() => {
    if (currentStepIndex.value >= flowSteps.value.length - 1) { pauseFlow(); return; }
    stepNext();
  }, 1200);
}
function pauseFlow() {
  isPlaying.value = false;
  if (playTimer !== null) { clearInterval(playTimer); playTimer = null; }
}

// ============ 页面加载 ============
onLoad(async (opts: Record<string, any>) => {
  try {
    action.value = String(opts?.action ?? '').trim();
    if (!action.value) {
      renderError.value = '未提供动作参数 action';
      return;
    }
    flowMermaidText.value = buildFlowMermaid(action.value);
    flowchartMermaidText.value = buildFlowchartMermaid(action.value);
    opeMermaidText.value = getOpeMermaidText();
    flowMermaidSvg.value = await renderMermaidToSvg(flowMermaidText.value);
    flowchartMermaidSvg.value = await renderMermaidToSvg(flowchartMermaidText.value);
    opeMermaidSvg.value = await renderMermaidToSvg(opeMermaidText.value);
  } catch (e: any) {
    renderError.value = String(e?.message || e) || '流程渲染失败';
  }
  try {
    await nextTick();
    if (flowSvgRef.value) flowSvgRef.value.innerHTML = flowMermaidSvg.value || '';
    if (flowchartSvgRef.value) flowchartSvgRef.value.innerHTML = flowchartMermaidSvg.value || '';
    if (opeSvgRef.value) opeSvgRef.value.innerHTML = opeMermaidSvg.value || '';
    prepareFlowHighlight(tab.value === 'chart' ? flowchartMermaidText.value : flowMermaidText.value);
  } catch (e: any) {
    renderError.value = String(e?.message || e) || '流程页面初始化失败';
  }
});
</script>

<style scoped>
:global(:root) {
  --obs-bg: #0b1020;
  --obs-panel: rgba(15, 23, 42, 0.92);
  --obs-border: rgba(148, 163, 184, 0.16);
  --obs-text: #e5e7eb;
  --obs-muted: #94a3b8;
  --obs-focus: rgba(96, 165, 250, 0.9);
  --obs-code-bg: rgba(2, 6, 23, 0.72);
  --obs-code-border: rgba(148, 163, 184, 0.18);
  --obs-code-text: #e5e7eb;
  --obs-hl-edge: #ffd54f;
  --obs-hl-edge-text: #ffe082;
  --obs-hl-node: #64b5f6;
  --obs-hl-node-text: #90caf9;
  --obs-hl-node-shadow: rgba(100, 181, 246, 0.95);
  --obs-hl-node-fill: rgba(100, 181, 246, 0.18);
}

.flow-page {
  position: absolute;
  top: 0; bottom: 0; left: 0; right: 0;
  display: flex; flex-direction: column;
  background: var(--obs-bg);
  color: var(--obs-text);
}
.flow-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 16px; border-bottom: 1px solid var(--obs-border);
  background: var(--obs-panel);
}
.header-left { display: flex; flex-direction: column; gap: 2px; }
.header-actions { display: flex; gap: 8px; }
.title { margin: 0; font-size: 15px; font-weight: 650; }
.subtitle { font-size: 12px; color: var(--obs-muted); }
.flow-body { flex: 1; padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; }
.obs-tabs { display: flex; gap: 6px; }
.obs-tab { border: 1px solid var(--obs-border); border-radius: 6px; padding: 4px 10px; background: var(--obs-panel); color: var(--obs-text); cursor: pointer; }
.obs-tab[data-active='true'] { border-color: var(--obs-focus); box-shadow: 0 0 0 1px var(--obs-focus) inset; }
.flow-error { margin: 0; padding: 8px 12px; border: 1px solid rgba(251, 113, 133, 0.45); border-radius: 8px; color: #fb7185; background: rgba(251, 113, 133, 0.12); }
.mermaid-actions { display: flex; justify-content: flex-end; padding-bottom: 8px; }
.mermaid-preview { max-height: 58vh; overflow: auto; background: var(--obs-code-bg); border: 1px solid var(--obs-code-border); border-radius: 10px; padding: 12px; }
.mermaid-code { margin: 12px 0 0 0; max-height: 24vh; overflow: auto; background: var(--obs-code-bg); border: 1px solid var(--obs-code-border); border-radius: 10px; padding: 12px; font-size: 12px; color: var(--obs-code-text); }
.flow-playbar { display: flex; gap: 8px; align-items: center; }
.playbar-info { margin-left: 8px; color: var(--obs-muted); font-size: 12px; }

/* 深度选择器：作用到 Mermaid SVG 内部 */
.mermaid-preview :deep(.aidoll-highlight-edge path),
.mermaid-preview :deep(.aidoll-highlight-edge line),
.mermaid-preview :deep(.aidoll-highlight-edge polygon) {
  stroke: var(--obs-hl-edge) !important;
  stroke-width: 2.5px !important;
  fill: var(--obs-hl-edge) !important;
}
.mermaid-preview :deep(.aidoll-highlight-edge text) {
  fill: var(--obs-hl-edge-text) !important;
  font-weight: 600 !important;
}
.mermaid-preview :deep(.aidoll-highlight-node rect) {
  stroke: var(--obs-hl-node) !important;
  stroke-width: 2.5px !important;
  fill: var(--obs-hl-node-fill) !important;
}
.mermaid-preview :deep(.aidoll-highlight-node text) {
  fill: var(--obs-hl-node-text) !important;
  font-weight: 600 !important;
}
</style>
