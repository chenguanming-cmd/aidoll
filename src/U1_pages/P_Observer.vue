<template>
  <div class="observer-page">
    <div class="observer-left">
      <iframe ref="iframeRef" class="observer-iframe" :src="appUrl" frameborder="0" @load="handleIframeLoad"></iframe>
    </div>
    <div class="observer-right">
      <div class="observer-header">
        <div class="header-left">
          <h2 class="title">观测平台</h2>
          <div class="subtitle">用于观测 Telemetry / DC 调用与页面联动</div>
        </div>
        <div class="header-actions">
          <button type="button" class="obs-btn obs-btn--danger obs-btn--plain obs-btn--sm" @click="clearEvents">
            <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5l1-2Zm1 6h2v10h-2V9Zm4 0h2v10h-2V9ZM7 9h2v10H7V9Zm-1 12h12a2 2 0 0 0 2-2V9h-2v10H6V9H4v10a2 2 0 0 0 2 2Z"/>
            </svg>
            清空日志
          </button>
        </div>
      </div>
      <div class="observer-controls">
        <div class="control-group">
          <div class="control-group-title">结算</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="onTestButton('settleClearS05')">S05 通关结算</button>
            <button type="button" class="obs-btn obs-btn--warning obs-btn--sm" @click="onTestButton('settleKillR06')">击杀 R06 结算</button>
            <button type="button" class="obs-btn obs-btn--success obs-btn--sm" @click="onTestButton('settleJoinR02')">加入 R02 结算</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">分支与属性</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--danger obs-btn--sm" @click="onTestButton('triggerTestBranch')">测试分支（属性要求 50）</button>
            <button type="button" class="obs-btn obs-btn--info obs-btn--sm" @click="onTestButton('setTestAttr60')">设置属性为 60</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">支付</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--warning obs-btn--sm" @click="onTestButton('testPaySuccess')">测试支付成功（30）</button>
            <button type="button" class="obs-btn obs-btn--danger obs-btn--sm" @click="onTestButton('testPayFail')">测试支付失败（200）</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">同步与存档</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="onTestButton('testRedDotSync')">测试红点同步（切换未读）</button>
            <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="onTestButton('setStaminaTo0')">设置体力为 0</button>
            <button type="button" class="obs-btn obs-btn--warning obs-btn--sm" @click="onTestButton('clearUnlockMap')">清空解锁信息</button>
            <button type="button" class="obs-btn obs-btn--danger obs-btn--sm" @click="onTestButton('testInvalidChapter')">测试非法章节ID</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">P_12 资料</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--success obs-btn--sm" @click="onTestButton('testProfileEdit', { name: '小明' })">测试 P_12 改名成功（小明）</button>
            <button type="button" class="obs-btn obs-btn--danger obs-btn--sm" @click="onTestButton('testProfileEdit', { name: 'admin' })">测试 P_12 改名失败（admin）</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">策略（P_10 / P_11）</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="onTestButton('testStrategyP10P11')" aria-label="一键自测 P_11 换肤">
              <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm1 14.414V6h-2v10.414l-3.293-3.293-1.414 1.414L12 20.121l5.707-5.586-1.414-1.414Z"/>
              </svg>
              一键自测（升级+换肤）
            </button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-group-title">音游（P_21 / M_04）</div>
          <div class="control-row">
            <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="onTestButton('testRhythmP21M04')" aria-label="一键自测 P_21 音游 M_04">
              <svg class="btn-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm-1 6.5v7l6-3.5-6-3.5Z"/>
              </svg>
              一键自测（音游）
            </button>
          </div>
        </div>
      </div>
      <div class="observer-panel">
        <div class="observer-events">
          <div class="event-head" role="row">
            <span class="h h-route">调用链</span>
            <span class="h h-time">时间</span>
            <span class="h h-type">类型</span>
            <span class="h h-name">名称</span>
            <span class="h h-status">状态</span>
          </div>

          <div v-if="events.length === 0" class="events-empty">
            <div class="empty-visual" aria-hidden="true">
              <svg width="44" height="44" viewBox="0 0 24 24">
                <path fill="currentColor" d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm2 0v12h12V6H6Zm2 3h8v2H8V9Zm0 4h6v2H8v-2Z"/>
              </svg>
            </div>
            <div class="empty-title">暂无日志</div>
            <div class="empty-desc">点击上方按钮或在左侧页面触发操作</div>
          </div>

          <button
            v-for="item in events"
            :key="item.id"
            class="event-row"
            type="button"
            @click="openEventDetail(item.event)"
            :aria-label="`打开日志详情：${formatEventName(item.event)}`"
          >
            <span class="route" :title="formatRoute(item.event)">{{ formatRoute(item.event) }}</span>
            <span class="time">{{ formatTime(item.event.ts) }}</span>
            <span class="type">{{ item.event.type }}</span>
            <span class="name" :title="formatEventTooltip(item.event)">{{ formatEventName(item.event) }}</span>
            <span class="status" :data-status="item.event.status">{{ item.event.status }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <teleport to="body">
    <div v-if="flowDialogVisible || debugForcePopup" class="obs-overlay" @click.self="closeFlowDialog">
      <div class="obs-modal" role="dialog" aria-modal="true" @click.stop>
        <div class="obs-dialog-header">
          <div class="obs-dialog-title">{{ flowDialogTitle }}</div>
          <button class="obs-dialog-close" type="button" @click="closeFlowDialog" aria-label="关闭">×</button>
        </div>

      <div class="obs-tabs">
        <button
          type="button"
          class="obs-tab"
          :data-active="flowDialogTab === 'flow'"
          @click="flowDialogTab = 'flow'"
        >
          调用流程
        </button>
        <button
          type="button"
          class="obs-tab"
          :data-active="flowDialogTab === 'chart'"
          @click="flowDialogTab = 'chart'"
        >
          流程图
        </button>
        <button
          type="button"
          class="obs-tab"
          :data-active="flowDialogTab === 'ope'"
          @click="flowDialogTab = 'ope'"
        >
          门控图
        </button>
      </div>

      <div v-if="flowRenderError" class="flow-error">
        {{ flowRenderError }}
      </div>
      <div v-if="flowLoading" class="flow-loading">
        正在生成流程图（首次加载可能稍慢）…
      </div>

      <div v-show="flowDialogTab === 'flow'">
        <div class="mermaid-actions">
        <button type="button" class="obs-btn obs-btn--sm" @click="copyToClipboard(flowMermaidText)">复制流程代码</button>
        <button type="button" class="obs-btn obs-btn--sm" @click="exportActiveSvg">导出SVG</button>
        </div>
        <div class="flow-playbar">
          <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="playFlow" :disabled="isPlaying || flowSteps.length===0">播放</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="pauseFlow" :disabled="!isPlaying">暂停</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="stepPrev" :disabled="flowSteps.length===0">上一步</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="stepNext" :disabled="flowSteps.length===0">下一步</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="resetFlow" :disabled="flowSteps.length===0">重置</button>
        <span class="playbar-tools">
          <span class="playbar-label">速度</span>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===0.5" @click="setSpeed(0.5)">0.5x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===1" @click="setSpeed(1)">1x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===2" @click="setSpeed(2)">2x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="highlightEnabled" @click="toggleHighlight">{{ highlightEnabled ? '高亮开' : '高亮关' }}</button>
        </span>
          <span class="playbar-info">
            步骤 {{ currentStepIndexDisplay }}/{{ flowSteps.length }}<span v-if="currentStepText"> · {{ currentStepText }}</span>
          </span>
        </div>
        <div class="mermaid-preview" ref="flowSvgRef"></div>
        <pre class="mermaid-code">{{ flowMermaidText }}</pre>
      </div>

      <div v-show="flowDialogTab === 'chart'">
        <div class="mermaid-actions">
        <button type="button" class="obs-btn obs-btn--sm" @click="copyToClipboard(flowchartMermaidText)">复制流程图代码</button>
        <button type="button" class="obs-btn obs-btn--sm" @click="exportActiveSvg">导出SVG</button>
        </div>
        <div class="flow-playbar">
          <button type="button" class="obs-btn obs-btn--primary obs-btn--sm" @click="playFlow" :disabled="isPlaying || flowSteps.length===0">播放</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="pauseFlow" :disabled="!isPlaying">暂停</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="stepPrev" :disabled="flowSteps.length===0">上一步</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="stepNext" :disabled="flowSteps.length===0">下一步</button>
          <button type="button" class="obs-btn obs-btn--sm" @click="resetFlow" :disabled="flowSteps.length===0">重置</button>
        <span class="playbar-tools">
          <span class="playbar-label">速度</span>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===0.5" @click="setSpeed(0.5)">0.5x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===1" @click="setSpeed(1)">1x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="speedFactor===2" @click="setSpeed(2)">2x</button>
          <button type="button" class="obs-btn obs-btn--sm" :data-active="highlightEnabled" @click="toggleHighlight">{{ highlightEnabled ? '高亮开' : '高亮关' }}</button>
        </span>
          <span class="playbar-info">
            步骤 {{ currentStepIndexDisplay }}/{{ flowSteps.length }}<span v-if="currentStepText"> · {{ currentStepText }}</span>
          </span>
        </div>
        <div class="mermaid-preview" ref="flowchartSvgRef"></div>
        <pre class="mermaid-code">{{ flowchartMermaidText }}</pre>
      </div>

      <div v-show="flowDialogTab === 'ope'">
        <div class="mermaid-actions">
          <button type="button" class="obs-btn obs-btn--sm" @click="copyToClipboard(opeMermaidText)">复制门控代码</button>
        </div>
        <div class="mermaid-preview" ref="opeSvgRef"></div>
        <pre class="mermaid-code">{{ opeMermaidText }}</pre>
      </div>
      </div>
    </div>

    <div v-if="eventDetailVisible" class="obs-overlay" @click.self="eventDetailVisible = false">
      <div class="obs-modal obs-modal--detail" role="dialog" aria-modal="true" @click.stop>
        <div class="obs-dialog-header">
          <div class="obs-dialog-title">{{ eventDetailTitle }}</div>
          <button class="obs-dialog-close" type="button" @click="eventDetailVisible = false" aria-label="关闭">×</button>
        </div>

      <div class="event-detail-header">
        <div class="event-detail-meta">
          <div class="meta-row"><span class="k">调用链</span><span class="v">{{ eventDetailEvent ? formatRoute(eventDetailEvent) : '-' }}</span></div>
          <div class="meta-row"><span class="k">时间</span><span class="v">{{ eventDetailEvent ? formatTime(eventDetailEvent.ts) : '-' }}</span></div>
          <div class="meta-row"><span class="k">类型</span><span class="v">{{ eventDetailEvent ? String(eventDetailEvent.type ?? '-') : '-' }}</span></div>
          <div class="meta-row"><span class="k">名称</span><span class="v">{{ eventDetailEvent ? String(eventDetailEvent.name ?? '-') : '-' }}</span></div>
          <div class="meta-row">
            <span class="k">状态</span>
            <span class="v status" :data-status="eventDetailEvent?.status" style="font-weight: 600;">{{ eventDetailEvent ? String(eventDetailEvent.status ?? '-') : '-' }}</span>
          </div>
        </div>
        <div class="event-detail-actions">
          <button type="button" class="obs-btn obs-btn--sm" @click="copyToClipboard(eventDetailText)">复制日志</button>
        </div>
      </div>
      <pre v-if="eventDetailConsoleText" class="event-detail-console">{{ eventDetailConsoleText }}</pre>
      <pre class="event-detail-pre">{{ eventDetailText }}</pre>
      </div>
    </div>
    <div v-if="debugOverlayVisible" class="obs-debug-overlay">
      <div class="obs-debug-title">调试提示</div>
      <div class="obs-debug-line">弹窗状态：{{ flowDialogVisible ? '显示中' : '未显示' }}</div>
      <div class="obs-debug-line">强制可见：{{ debugForcePopup ? '是' : '否' }}</div>
      <div class="obs-debug-line">最新动作：{{ debugOverlayText }}</div>
      <div class="obs-debug-line">时间：{{ debugOverlayUpdatedAt ? new Date(debugOverlayUpdatedAt).toLocaleTimeString() : '-' }}</div>
      <div class="obs-debug-line">顶层元素：{{ debugTopElement || '-' }}</div>
    </div>
  </teleport>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, nextTick, watch } from 'vue';

type ObserverMessage = {
  __aidoll_observer__?: boolean;
  kind?: string;
  event?: any;
};

const events = ref<{ id: number; event: any }[]>([]);
let counter = 0;
// 中文注解：为避免“高频事件导致父组件反复补丁更新”，将遥测事件先缓冲，再定时批量入队
let eventsBuffer: { id: number; event: any }[] = [];
let eventsFlushTimer: number | null = null;

const iframeRef = ref<HTMLIFrameElement | null>(null);

const P3_URL = typeof window === 'undefined' ? '/U1_pages/P_3?embed=1' : '/#/U1_pages/P_3?embed=1';
const P12_URL = typeof window === 'undefined' ? '/U1_pages/P_12?embed=1' : '/#/U1_pages/P_12?embed=1';
const P21_URL = typeof window === 'undefined' ? '/U1_pages/P_21?embed=1' : '/#/U1_pages/P_21?embed=1';
const appUrl = ref(P3_URL);

const iframeLoaded = ref(false);
const pendingCmd = ref<{ action: string; payload?: any } | null>(null);

watch(appUrl, () => {
  iframeLoaded.value = false;
});

function handleIframeLoad() {
  iframeLoaded.value = true;
  const cmd = pendingCmd.value;
  if (!cmd) return;
  pendingCmd.value = null;
  sendCmd(cmd.action, cmd.payload);
}

const flowDialogVisible = ref(false);
const flowDialogTitle = ref('调用流程');
const flowDialogTab = ref<'flow' | 'chart' | 'ope'>('flow');
const flowMermaidText = ref('');
const flowchartMermaidText = ref('');
const opeMermaidText = ref('');
const flowMermaidSvg = ref('');
const flowchartMermaidSvg = ref('');
const opeMermaidSvg = ref('');
const flowRenderError = ref('');
// 中文注解：流程图渲染可能较慢，所以先弹窗，再异步渲染，避免“看起来没弹窗”
const flowLoading = ref(false);
const flowSvgRef = ref<HTMLElement | null>(null);
const flowchartSvgRef = ref<HTMLElement | null>(null);
const opeSvgRef = ref<HTMLElement | null>(null);
const debugOverlayVisible = ref(false);
const debugOverlayText = ref('');
const debugOverlayUpdatedAt = ref(0);
const debugForcePopup = ref(false);
const debugTopElement = ref('');
let fallbackOverlayEl: HTMLElement | null = null;
let fallbackStyleEl: HTMLStyleElement | null = null;

// 中文注解：高亮播放状态
type FlowStep = { from: string; to: string; label: string; fromLabel: string; toLabel: string };
const flowSteps = ref<FlowStep[]>([]);
const currentStepIndex = ref<number>(-1);
const isPlaying = ref(false);
let playTimer: number | null = null;
const speedFactor = ref(1);
const highlightEnabled = ref(true);
const currentStepIndexDisplay = computed(() => (currentStepIndex.value < 0 ? 0 : currentStepIndex.value + 1));
const currentStepText = computed(() => {
  const idx = currentStepIndex.value;
  if (idx < 0 || idx >= flowSteps.value.length) return '';
  const step = flowSteps.value[idx];
  const from = String(step?.fromLabel ?? step?.from ?? '').trim();
  const to = String(step?.toLabel ?? step?.to ?? '').trim();
  const label = String(step?.label ?? '').trim();
  const text = label ? `${from} -> ${to}：${label}` : `${from} -> ${to}`;
  if (text.length > 80) return text.slice(0, 80) + '…';
  return text;
});

const eventDetailVisible = ref(false);
const eventDetailEvent = ref<any>(null);
const eventDetailTitle = computed(() => {
  const ev = eventDetailEvent.value;
  if (!ev) return '日志详情';
  const type = String(ev.type ?? 'UNKNOWN');
  const name = String(ev.name ?? '');
  return name ? `${type} - ${name}` : `${type} - 日志详情`;
});
const eventDetailText = computed(() => {
  const ev = eventDetailEvent.value;
  if (!ev) return '';
  return safeStringify(ev);
});

const eventDetailConsoleText = computed(() => {
  const ev = eventDetailEvent.value;
  if (!ev) return '';
  const type = String(ev?.type ?? '');
  const name = String(ev?.name ?? '');
  if (type !== 'LOG' || !name.startsWith('console_')) return '';
  const text = ev?.data?.text;
  if (typeof text === 'string' && text.trim()) return text;
  return '';
});

function formatEventName(ev: any): string {
  const type = String(ev?.type ?? '');
  const name = String(ev?.name ?? '');

  if (type === 'LOG' && name.startsWith('console_')) {
    const line = typeof ev?.data?.textLine === 'string' ? ev.data.textLine : formatConsoleArgs(ev?.data?.args);
    return line ? `${name}: ${line}` : name;
  }

  return name || '-';
}

function formatEventTooltip(ev: any): string {
  const type = String(ev?.type ?? '');
  const name = String(ev?.name ?? '');

  if (type === 'LOG' && name.startsWith('console_')) {
    const line = typeof ev?.data?.textLine === 'string' ? ev.data.textLine : formatConsoleArgs(ev?.data?.args);
    return line ? `${name}: ${line}` : name;
  }

  return name;
}

function formatConsoleArgs(args: any): string {
  if (args === null || args === undefined) return '';
  const list = Array.isArray(args) ? args : [args];
  const parts: string[] = [];

  for (const a of list) {
    if (a === null || a === undefined) {
      parts.push(String(a));
      continue;
    }
    if (typeof a === 'string') {
      parts.push(a);
      continue;
    }
    try {
      parts.push(JSON.stringify(a));
    } catch {
      try {
        parts.push(String(a));
      } catch {
        parts.push('[Unserializable]');
      }
    }
  }

  const out = parts.join(' ');
  if (out.length > 500) return out.slice(0, 500) + '…';
  return out;
}

function formatRoute(ev: any): string {
  const type = String(ev?.type ?? '');
  const name = String(ev?.name ?? '');

  if (type === 'LOG' && name.startsWith('console_')) return 'P_3->Console';
  if (type === 'API') return 'ApiClient->TelemetryReporter';

  const inferred = inferTelemetryCaller(name, ev?.data);
  return `${inferred}->TelemetryReporter`;
}

function inferTelemetryCaller(name: string, data: any): string {
  if (name.startsWith('fact_')) return 'FactStore';
  if (name.startsWith('voucher_')) return 'VoucherStore';
  if (name === 'sql_trace') return 'SqliteAdapter';
  if (name.startsWith('wasm_')) return 'WasmAdapter';

  if (name.startsWith('dc_')) {
    if (name === 'dc_reddot_sync') return 'RedDotInputDC';
    if (name === 'dc_profile_edit') return 'ProfileInputDC';
    if (name.includes('settle')) return 'BranchDispatchDC';
    return 'StoryInputDC';
  }

  const domain = typeof data?.domain === 'string' ? data.domain : '';
  if (domain) return domain;

  return 'App';
}

function safeClone(value: any): any {
  if (value === null || value === undefined) return value;
  const shouldRedactKey = (key: string) => /pass(word)?|token|secret|cookie|authorization/i.test(key);
  const seen = new WeakMap<object, true>();
  const toPlain = (val: any, depth: number): any => {
    if (depth <= 0) return '[Truncated]';
    if (val === null || val === undefined) return val;
    const t = typeof val;
    if (t === 'string' || t === 'number' || t === 'boolean') return val;
    if (t === 'bigint') return String(val);
    if (t === 'function') return undefined;
    if (val instanceof Error) {
      return {
        name: val.name,
        message: val.message,
        stack: typeof val.stack === 'string' ? val.stack : undefined,
      };
    }
    if (Array.isArray(val)) {
      return val.slice(0, 50).map(v => toPlain(v, depth - 1));
    }
    if (t !== 'object') return String(val);
    if (seen.has(val)) return '[Circular]';
    seen.set(val, true);
    const out: Record<string, any> = {};
    const keys = Object.keys(val).slice(0, 100);
    for (const k of keys) {
      if (!k) continue;
      if (shouldRedactKey(k)) {
        out[k] = '[REDACTED]';
        continue;
      }
      if (k === '_') continue;
      let next: any;
      try {
        next = (val as any)[k];
      } catch {
        next = '[Unreadable]';
      }
      out[k] = toPlain(next, depth - 1);
    }
    return out;
  };
  try {
    return toPlain(value, 6);
  } catch {
    return undefined;
  }
}

function normalizeObserverEvent(ev: any): any {
  const tsRaw = ((): any => {
    try { return ev?.ts; } catch { return undefined; }
  })();
  const tsNum = typeof tsRaw === 'number' ? tsRaw : Number(tsRaw);
  const ts = Number.isFinite(tsNum) ? tsNum : Date.now();

  const type = ((): string => {
    try { return String(ev?.type ?? ''); } catch { return ''; }
  })();
  const name = ((): string => {
    try { return String(ev?.name ?? ''); } catch { return ''; }
  })();
  const status = ((): string => {
    try { return String(ev?.status ?? ''); } catch { return ''; }
  })();

  const data = ((): any => {
    try { return safeClone(ev?.data); } catch { return undefined; }
  })();

  const base = { ts, type, name, status, data };
  const cloned = safeClone(base);
  return cloned ?? base;
}

function handleMessage(e: MessageEvent) {
  const data = e.data as ObserverMessage;
  if (!data || data.__aidoll_observer__ !== true) return;
  if (!data.event) return;

  counter += 1;
  eventsBuffer.push({ id: counter, event: normalizeObserverEvent(data.event) });
  if (eventsFlushTimer === null) {
    eventsFlushTimer = window.setTimeout(() => {
      // 中文注解：将入队操作放入下一帧执行，进一步降低与 Vue 调度器的冲突概率
      window.requestAnimationFrame(() => {
        try {
          const current = Array.isArray(events.value) ? events.value : [];
          const buffer = Array.isArray(eventsBuffer) ? eventsBuffer : [];
          if (buffer.length) {
            const merged = current.concat(buffer);
            const next = merged.length > 500 ? merged.slice(-500) : merged;
            events.value = next.map(item => ({ id: item.id, event: normalizeObserverEvent(item.event) }));
          }
        } catch { 
        } finally {
          eventsBuffer = [];
          if (eventsFlushTimer !== null) {
            window.clearTimeout(eventsFlushTimer);
            eventsFlushTimer = null;
          }
        }
      });
    }, 60);
  }
}

function clearEvents() {
  events.value = [];
  eventDetailVisible.value = false;
  eventDetailEvent.value = null;
}

function sendCmd(action: string, payload?: any) {
  const win = iframeRef.value?.contentWindow;
  if (!win || !iframeLoaded.value) {
    pendingCmd.value = { action, payload };
    return;
  }

  // 只向左侧 iframe 发送“测试指令”，让被嵌入页面执行对应的 DC/调试函数
  try {
    win.postMessage(
      {
        __aidoll_observer_cmd__: true,
        action,
        payload,
      },
      '*'
    );
  } catch { }
}

function actionLabel(action: string): string {
  switch (action) {
    case 'settleClearS05':
      return 'S05 通关结算';
    case 'settleKillR06':
      return '击杀 R06 结算';
    case 'settleJoinR02':
      return '加入 R02 结算';
    case 'triggerTestBranch':
      return '测试分支（属性要求 50）';
    case 'setTestAttr60':
      return '设置属性为 60';
    case 'testPaySuccess':
      return '测试支付成功（30）';
    case 'testPayFail':
      return '测试支付失败（200）';
    case 'testRedDotSync':
      return '测试红点同步（切换未读）';
    case 'setStaminaTo0':
      return '设置体力为 0';
    case 'clearUnlockMap':
      return '清空解锁信息';
    case 'testInvalidChapter':
      return '测试非法章节ID';
    case 'testProfileEdit':
      return '测试 P_12 改名（blur）';
    case 'testStrategyP10P11':
      return '一键自测（P_10 升级 + P_11 换肤）';
    case 'testRhythmP21M04':
      return '一键自测（P_21 音游 M_04）';
    default:
      return action;
  }
}

function buildFlowMermaid(action: string): string {
  const title = actionLabel(action);

  if (action === 'testStrategyP10P11') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant SQL as SqliteAdapter',
      'participant LU as LevelUpInputDC',
      'participant SK as SkinInputDC',
      'participant WASM as preload_engine.wasm',
      'participant R as StoryRenderer',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>SQL: init() / 准备角色与库存数据',
      'I->>LU: initChar(key)',
      'LU->>WASM: 写入 Shared Mem(Input) + levelup_handle_sim()',
      'WASM-->>LU: 读回 Shared Mem(Output) 预览结果',
      'I->>SQL: consumeStrategyMats(扣材料)',
      'I->>LU: dc_levelup_commit(key)',
      'LU->>WASM: 写入 Shared Mem(Input) + levelup_handle_commit()',
      'WASM-->>LU: 读回 Shared Mem(Output) 提交结果',
      'I->>SQL: setStrategyCharState(落库等级/战力)',
      'I->>SK: dc_skin_switch({id,key})',
      'SK->>WASM: 写入 Shared Mem(Input) + skin_handle_switch()',
      'WASM-->>SK: 读回 Shared Mem(Output) 换肤结果',
      'SK->>SQL: setStrategyActiveSkin(落库当前皮肤)',
      'I->>R: createToast(汇总结果)',
      'R->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'testProfileEdit') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_12(iframe)',
      'participant S as S_12_1(Store)',
      'participant DC as ProfileInputDC',
      'participant F as FactStore',
      'participant API as UserProfileApi',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action, {name})',
      'I->>S: enterEdit() / set editableUsername',
      'I->>S: saveUsername(name) (blur)',
      'S->>DC: dc_profile_edit(name)',
      'DC->>F: append(FACT_EDIT)(仅 ok 时)',
      'F->>T: report(fact_append + fact_publish)',
      'T-->>Obs: postMessage(telemetry)',
      'DC->>T: report(dc_profile_edit)',
      'T-->>Obs: postMessage(telemetry)',
      'S->>API: updateUsername(name)',
    ].join('\n');
  }

  if (action === 'testRhythmP21M04') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_21(iframe)',
      'participant UI as S_108(Store)',
      'participant DC as RhythmInputDC',
      'participant WASM as preload_engine.wasm',
      'participant SQL as SqliteAdapter',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>UI: resetGame() / startGame(beatmap,sequence)',
      'UI->>DC: initBeatmap() / start()',
      'DC->>WASM: 写入 Shared Mem(Input) + m04_init/m04_start',
      'I->>UI: updateMusicTime(t) / handleBeatAction()',
      'UI->>DC: tick(t) / hit(t)',
      'DC->>WASM: 写入 Shared Mem(Input) + m04_tick/m04_input_hit',
      'WASM-->>DC: 读回 Shared Mem(Output)',
      'DC->>SQL: resolveRhythmReward(score) + writeRhythmRun',
      'SQL->>T: report(sql_trace)',
      'T-->>Obs: postMessage(telemetry)',
      'DC->>T: report(dc_m04_init/dc_m04_hit)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'testRedDotSync') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant DC as RedDotInputDC',
      'participant F as FactStore',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>DC: dc_reddot_sync(Counts{mail})',
      'DC->>F: append(FACT_DOT)(仅变化时)',
      'F->>T: report(fact_append + fact_publish)',
      'T-->>Obs: postMessage(telemetry)',
      'DC->>T: report(dc_reddot_sync)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'settleClearS05' || action === 'settleKillR06' || action === 'settleJoinR02') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant DC as BranchDispatchDC',
      'participant F as FactStore',
      'participant T as TelemetryReporter',
      'participant SQL as SqliteAdapter',
      'participant V as VoucherStore',
      '',
      'Obs->>I: postMessage(action)',
      'I->>DC: dc_settle_submit(payload)',
      'DC->>F: append(FACT_STATEWRITE_COMMIT)',
      'F->>T: report(fact_append + fact_publish)',
      'T-->>Obs: postMessage(telemetry)',
      'DC->>SQL: writeJoin/writeKill/writeClear',
      'DC->>SQL: logTrace(SETTLE_SUBMIT)',
      'SQL->>T: report(sql_trace)',
      'T-->>Obs: postMessage(telemetry)',
      'DC->>V: append(VCH_SECRET_GATE_R09 / VCH_REWARD_GRANT ...)',
      'V->>T: report(voucher_append)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'testPaySuccess' || action === 'testPayFail') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant WASM as StoryWasmAdapter',
      'participant DC as StoryInputDC',
      'participant S as S_3_1(Store)',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>WASM: init() / setPlayerGold(100)',
      'I->>WASM: transitionToWaitPay()',
      'I->>DC: dc_confirm_cost(cost)',
      'DC->>S: handleUserChoice/confirmCost(根据状态机)',
      'S->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'setTestAttr60') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant WASM as StoryWasmAdapter',
      'participant R as StoryRenderer',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>WASM: init()',
      'I->>WASM: setPlayerAttribute(60)',
      'I->>R: createToast("玩家属性已设置为 60")',
      'R->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'triggerTestBranch') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant UI as UIStateStore',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>UI: setBranchChoiceVisible(true)',
      'I->>UI: setBranchChoiceData(question, options)',
      'UI->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'setStaminaTo0') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant S as S_99_2(Store)',
      'participant R as StoryRenderer',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>S: initAssets()',
      'I->>S: energyCount = 0',
      'I->>R: createToast("体力已设置为 0")',
      'R->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'clearUnlockMap') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant SS as StorySnapshotStore',
      'participant R as StoryRenderer',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>SS: unlock_map = {}',
      'I->>R: createToast("解锁信息已清空")',
      'R->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  if (action === 'testInvalidChapter') {
    return [
      'sequenceDiagram',
      `title ${title} - 调用流程`,
      'participant Obs as P_Observer(按钮)',
      'participant I as P_3(iframe)',
      'participant DC as StoryInputDC',
      'participant SER as StorySerializer',
      'participant V as VoucherStore',
      'participant R as StoryRenderer',
      'participant T as TelemetryReporter',
      '',
      'Obs->>I: postMessage(action)',
      'I->>DC: dc_chapter_select("INVALID")',
      'DC->>SER: serializeChapterSelect("INVALID")',
      'SER-->>DC: ok=false / message',
      'DC->>V: append(VCH_LOCK_HINT)',
      'DC->>R: createToast("章节校验失败")',
      'R->>T: report(telemetry)',
      'T-->>Obs: postMessage(telemetry)',
    ].join('\n');
  }

  return [
    'sequenceDiagram',
    `title ${title} - 调用流程`,
    'participant Obs as P_Observer(按钮)',
    'participant I as P_3(iframe)',
    'participant DC as StoryInputDC',
    'participant S as S_3_1(Store)',
    'participant T as TelemetryReporter',
    '',
    'Obs->>I: postMessage(action)',
    'I->>DC: dc_story_next(0)',
    'DC->>S: handleUserNext()',
    'S->>T: report(telemetry)',
    'T-->>Obs: postMessage(telemetry)',
  ].join('\n');
}

function buildFlowchartMermaid(action: string): string {
  const title = actionLabel(action);

  if (action === 'testStrategyP10P11') {
    return [
      "%%{init: {'theme': 'base', 'themeVariables': { 'background': '#ffffff', 'primaryColor': '#ffffff', 'lineColor': '#60a5fa', 'textColor': '#111827'}}}%%",
      'flowchart LR',
      '',
      'classDef trigger fill:#ffffff,stroke:#ff6600,color:#ff6600,stroke-width:2px;',
      'classDef dc fill:#e6f3ff,stroke:#0066cc,color:#333333,stroke-width:2px;',
      'classDef store fill:#e3d4f5,stroke:#a486c9,color:#333333,stroke-width:2px;',
      'classDef infra fill:#fff8e1,stroke:#b38600,color:#333333,stroke-width:2px;',
      'classDef endstate fill:#e6ffe6,stroke:#006600,color:#333333,stroke-width:2px;',
      'linkStyle default stroke:#60a5fa,stroke-width:2px;',
      '',
      `subgraph OBS["P_Observer（观测平台）"]`,
      'direction TB',
      `OBS_BTN["点击：${title}"]:::trigger`,
      'end',
      '',
      `subgraph IFRAME["P_3（iframe 内页面）"]`,
      'direction TB',
      'IF_POST["postMessage(action)"]:::infra',
      'end',
      '',
      'SQL_DB["SqliteAdapter"]:::infra',
      'DC_LU["LevelUpInputDC"]:::dc',
      'DC_SK["SkinInputDC"]:::dc',
      'WASM["preload_engine.wasm\n(Shared Mem)"]:::infra',
      'RENDER["StoryRenderer"]:::infra',
      'TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. init/准备数据" --> SQL_DB',
      'IF_POST -- "3. initChar" --> DC_LU',
      'DC_LU -- "4. sim 写入/读回" --> WASM',
      'IF_POST -- "5. 扣材料" --> SQL_DB',
      'IF_POST -- "6. commit" --> DC_LU',
      'DC_LU -- "7. commit 写入/读回" --> WASM',
      'IF_POST -- "8. 落库状态" --> SQL_DB',
      'IF_POST -- "9. 换肤" --> DC_SK',
      'DC_SK -- "10. switch 写入/读回" --> WASM',
      'DC_SK -- "11. 落库皮肤" --> SQL_DB',
      'IF_POST -- "12. Toast" --> RENDER',
      'RENDER -- "13. report" --> TEL',
      'TEL -- "14. postMessage" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'testProfileEdit') {
    const baseP12 = [
      "%%{init: {'theme': 'base', 'themeVariables': { 'background': '#ffffff', 'primaryColor': '#ffffff', 'lineColor': '#60a5fa', 'textColor': '#111827'}}}%%",
      'flowchart LR',
      '',
      'classDef trigger fill:#ffffff,stroke:#ff6600,color:#ff6600,stroke-width:2px;',
      'classDef dc fill:#e6f3ff,stroke:#0066cc,color:#333333,stroke-width:2px;',
      'classDef store fill:#e3d4f5,stroke:#a486c9,color:#333333,stroke-width:2px;',
      'classDef infra fill:#fff8e1,stroke:#b38600,color:#333333,stroke-width:2px;',
      'classDef endstate fill:#e6ffe6,stroke:#006600,color:#333333,stroke-width:2px;',
      'linkStyle default stroke:#60a5fa,stroke-width:2px;',
      '',
      `subgraph OBS["P_Observer（观测平台）"]`,
      'direction TB',
      `OBS_BTN["点击：${title}"]:::trigger`,
      'end',
      '',
      `subgraph IFRAME["P_12（iframe 内页面）"]`,
      'direction TB',
      'IF_POST["postMessage(action)"]:::infra',
      'end',
      '',
    ];

    return [
      ...baseP12,
      'S12["S_12_1(Store)"]:::store',
      'DC_PROFILE["ProfileInputDC"]:::dc',
      'F_FACT["FactStore"]:::store',
      'API_USER["UserProfileApi"]:::infra',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. enterEdit()/set editableUsername" --> S12',
      'S12 -- "3. saveUsername(name)" --> S12',
      'S12 -- "4. dc_profile_edit(name)" --> DC_PROFILE',
      'DC_PROFILE -- "5. append(FACT_EDIT)(仅 ok)" --> F_FACT',
      'F_FACT -- "6. report(fact_append/fact_publish)" --> T_TEL',
      'T_TEL -- "7. postMessage(telemetry)" --> OBS_BTN',
      'DC_PROFILE -- "8. report(dc_profile_edit)" --> T_TEL',
      'T_TEL -- "9. postMessage(telemetry)" --> OBS_BTN',
      'S12 -- "10. updateUsername(name)" --> API_USER',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'testRhythmP21M04') {
    const baseP21 = [
      "%%{init: {'theme': 'base', 'themeVariables': { 'background': '#ffffff', 'primaryColor': '#ffffff', 'lineColor': '#60a5fa', 'textColor': '#111827'}}}%%",
      'flowchart LR',
      '',
      'classDef trigger fill:#ffffff,stroke:#ff6600,color:#ff6600,stroke-width:2px;',
      'classDef dc fill:#e6f3ff,stroke:#0066cc,color:#333333,stroke-width:2px;',
      'classDef store fill:#e3d4f5,stroke:#a486c9,color:#333333,stroke-width:2px;',
      'classDef infra fill:#fff8e1,stroke:#b38600,color:#333333,stroke-width:2px;',
      'classDef endstate fill:#e6ffe6,stroke:#006600,color:#333333,stroke-width:2px;',
      'linkStyle default stroke:#60a5fa,stroke-width:2px;',
      '',
      `subgraph OBS["P_Observer（观测平台）"]`,
      'direction TB',
      `OBS_BTN["点击：${title}"]:::trigger`,
      'end',
      '',
      `subgraph IFRAME["P_21（iframe 内页面）"]`,
      'direction TB',
      'IF_POST["postMessage(action)"]:::infra',
      'end',
      '',
    ];

    return [
      ...baseP21,
      'S108["S_108(Store)"]:::store',
      'DC_M04["RhythmInputDC"]:::dc',
      'WASM["preload_engine.wasm\n(Shared Mem)"]:::infra',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. reset/start" --> S108',
      'S108 -- "3. initBeatmap/start" --> DC_M04',
      'DC_M04 -- "4. m04_init/m04_start" --> WASM',
      'IF_POST -- "5. tick/hit" --> S108',
      'S108 -- "6. m04_tick/m04_input_hit" --> DC_M04',
      'DC_M04 -- "7. 写入/读回 Shared Mem" --> WASM',
      'DC_M04 -- "8. report" --> T_TEL',
      'T_TEL -- "9. postMessage" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  const base = [
    "%%{init: {'theme': 'base', 'themeVariables': { 'background': '#ffffff', 'primaryColor': '#ffffff', 'lineColor': '#60a5fa', 'textColor': '#111827'}}}%%",
    'flowchart LR',
    '',
    'classDef trigger fill:#ffffff,stroke:#ff6600,color:#ff6600,stroke-width:2px;',
    'classDef dc fill:#e6f3ff,stroke:#0066cc,color:#333333,stroke-width:2px;',
    'classDef store fill:#e3d4f5,stroke:#a486c9,color:#333333,stroke-width:2px;',
    'classDef infra fill:#fff8e1,stroke:#b38600,color:#333333,stroke-width:2px;',
    'classDef endstate fill:#e6ffe6,stroke:#006600,color:#333333,stroke-width:2px;',
    'linkStyle default stroke:#60a5fa,stroke-width:2px;',
    '',
    `subgraph OBS["P_Observer（观测平台）"]`,
    'direction TB',
    `OBS_BTN["点击：${title}"]:::trigger`,
    'end',
    '',
    `subgraph IFRAME["P_3（iframe 内页面）"]`,
    'direction TB',
    'IF_POST["postMessage(action)"]:::infra',
    'end',
    '',
  ];

  const settle = () => [
    ...base,
    'DC_BRANCH["BranchDispatchDC"]:::dc',
    'F_FACT["FactStore"]:::store',
    'T_TEL["TelemetryReporter"]:::infra',
    'SQL_DB["SqliteAdapter"]:::infra',
    'V_VOUCH["VoucherStore"]:::store',
    'END_OK(("完成")):::endstate',
    '',
    'OBS_BTN -- "1. 点击" --> IF_POST',
    'IF_POST -- "2. dc_settle_submit(payload)" --> DC_BRANCH',
    'DC_BRANCH -- "3. append(FACT_STATEWRITE_COMMIT)" --> F_FACT',
    'F_FACT -- "4. report(fact_append)" --> T_TEL',
    'T_TEL -- "5. postMessage(telemetry)" --> OBS_BTN',
    'DC_BRANCH -- "6. writeJoin/writeKill/writeClear" --> SQL_DB',
    'SQL_DB -- "7. report(sql_trace)" --> T_TEL',
    'T_TEL -- "8. postMessage(telemetry)" --> OBS_BTN',
    'DC_BRANCH -- "9. append(VCH_...)" --> V_VOUCH',
    'V_VOUCH -- "10. report(voucher_append)" --> T_TEL',
    'T_TEL -- "11. postMessage(telemetry)" --> OBS_BTN',
    'OBS_BTN --> END_OK',
  ].join('\n');

  if (action === 'testRedDotSync') {
    return [
      ...base,
      'DC_DOT["RedDotInputDC"]:::dc',
      'F_FACT["FactStore"]:::store',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. testRedDotSync(toggle)" --> DC_DOT',
      'DC_DOT -- "3. append(FACT_DOT)(仅变化时)" --> F_FACT',
      'F_FACT -- "4. report(fact_append/fact_publish)" --> T_TEL',
      'T_TEL -- "5. postMessage(telemetry)" --> OBS_BTN',
      'DC_DOT -- "6. report(dc_reddot_sync)" --> T_TEL',
      'T_TEL -- "7. postMessage(telemetry)" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'settleClearS05' || action === 'settleKillR06' || action === 'settleJoinR02') return settle();

  if (action === 'testPaySuccess' || action === 'testPayFail') {
    return [
      ...base,
      'WASM["StoryWasmAdapter"]:::infra',
      'DC_STORY["StoryInputDC"]:::dc',
      'S_STORY["S_3_1(Store)"]:::store',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. init() / setPlayerGold(100)" --> WASM',
      'WASM -- "3. transitionToWaitPay()" --> WASM',
      'IF_POST -- "4. dc_confirm_cost(cost)" --> DC_STORY',
      'DC_STORY -- "5. confirmCost(根据 FSM)" --> S_STORY',
      'S_STORY -- "6. report(telemetry)" --> T_TEL',
      'T_TEL -- "7. postMessage(telemetry)" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'setTestAttr60') {
    return [
      ...base,
      'WASM["StoryWasmAdapter"]:::infra',
      'R_RENDER["StoryRenderer"]:::infra',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. init()" --> WASM',
      'WASM -- "3. setPlayerAttribute(60)" --> WASM',
      'IF_POST -- "4. createToast(提示)" --> R_RENDER',
      'R_RENDER -- "5. report(telemetry)" --> T_TEL',
      'T_TEL -- "6. postMessage(telemetry)" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'triggerTestBranch') {
    return [
      ...base,
      'UI_STORE["UIStateStore"]:::store',
      'T_TEL["TelemetryReporter"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. setBranchChoiceVisible(true)" --> UI_STORE',
      'IF_POST -- "3. setBranchChoiceData(...)" --> UI_STORE',
      'UI_STORE -- "4. report(telemetry)" --> T_TEL',
      'T_TEL -- "5. postMessage(telemetry)" --> OBS_BTN',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'setStaminaTo0') {
    return [
      ...base,
      'S_ASSET["S_99_2(Store)"]:::store',
      'R_RENDER["StoryRenderer"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. initAssets()" --> S_ASSET',
      'S_ASSET -- "3. energyCount = 0" --> S_ASSET',
      'IF_POST -- "4. createToast(提示)" --> R_RENDER',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'clearUnlockMap') {
    return [
      ...base,
      'S_SNAP["StorySnapshotStore"]:::store',
      'R_RENDER["StoryRenderer"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. unlock_map = {}" --> S_SNAP',
      'IF_POST -- "3. createToast(提示)" --> R_RENDER',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  if (action === 'testInvalidChapter') {
    return [
      ...base,
      'DC_STORY["StoryInputDC"]:::dc',
      'SER["StorySerializer"]:::infra',
      'V_VOUCH["VoucherStore"]:::store',
      'R_RENDER["StoryRenderer"]:::infra',
      'END_OK(("完成")):::endstate',
      '',
      'OBS_BTN -- "1. 点击" --> IF_POST',
      'IF_POST -- "2. dc_chapter_select(INVALID)" --> DC_STORY',
      'DC_STORY -- "3. serializeChapterSelect(INVALID)" --> SER',
      'SER -- "4. ok=false / message" --> DC_STORY',
      'DC_STORY -- "5. append(VCH_LOCK_HINT)" --> V_VOUCH',
      'DC_STORY -- "6. createToast(提示)" --> R_RENDER',
      'OBS_BTN --> END_OK',
    ].join('\n');
  }

  return [
    ...base,
    'DC_STORY["StoryInputDC"]:::dc',
    'S_STORY["S_3_1(Store)"]:::store',
    'T_TEL["TelemetryReporter"]:::infra',
    'END_OK(("完成")):::endstate',
    '',
    'OBS_BTN -- "1. 点击" --> IF_POST',
    'IF_POST -- "2. dc_story_next(0)" --> DC_STORY',
    'DC_STORY -- "3. handleUserNext()" --> S_STORY',
    'S_STORY -- "4. report(telemetry)" --> T_TEL',
    'T_TEL -- "5. postMessage(telemetry)" --> OBS_BTN',
    'OBS_BTN --> END_OK',
  ].join('\n');
}

function getOpeMermaidText(): string {
  // @ts-ignore
  const dcm = (globalThis as any).DCM;
  if (dcm && dcm.sql && typeof dcm.sql.exportMermaid === 'function') {
    try {
      const out = dcm.sql.exportMermaid();
      if (typeof out === 'string' && out.trim()) return out;
    } catch { }
  }
  return 'graph TD\nE[DCM 未就绪或 exportMermaid 不可用]';
}

async function renderMermaidToSvg(code: string): Promise<string> {
  if (typeof window === 'undefined') return '';
  const m = await import('mermaid');
  const mermaid = (m as any).default ?? (m as any);
  try {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
  } catch { }
  const id = `m_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  try {
    const res = await mermaid.render(id, code);
    if (res?.svg && String(res.svg).trim()) return String(res.svg);
  } catch { }
  try {
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.innerHTML = `<div class="mermaid">${code}</div>`;
    document.body.appendChild(container);
    try { await (mermaid.run?.() ?? Promise.resolve()); } catch { }
    const svgEl = container.querySelector('svg');
    const svg = svgEl ? svgEl.outerHTML : '';
    document.body.removeChild(container);
    if (svg && svg.trim()) return svg;
  } catch { }
  return '';
}

async function waitForEl(elRef: { value: HTMLElement | null }, maxFrames = 30): Promise<HTMLElement | null> {
  for (let i = 0; i < maxFrames; i += 1) {
    const el = elRef.value;
    if (el) return el;
    await nextTick();
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
  }
  return elRef.value;
}

async function ensureFlowTabRendered(tab: 'flow' | 'chart' | 'ope') {
  const errors: string[] = [];
  flowLoading.value = true;
  try {
    if (tab === 'flow') {
      if (!flowMermaidSvg.value) {
        try {
          flowMermaidSvg.value = await renderMermaidToSvg(flowMermaidText.value);
        } catch (err: any) {
          errors.push(`流程: ${String(err?.message || err)}`);
        }
      }
      try {
        const el = await waitForEl(flowSvgRef);
        if (el) el.innerHTML = flowMermaidSvg.value || '';
      } catch { }
      if (!flowMermaidSvg.value) errors.push('流程: 渲染为空');
      return;
    }

    if (tab === 'chart') {
      if (!flowchartMermaidSvg.value) {
        try {
          flowchartMermaidSvg.value = await renderMermaidToSvg(flowchartMermaidText.value);
        } catch (err: any) {
          errors.push(`流程图: ${String(err?.message || err)}`);
        }
      }
      try {
        const el = await waitForEl(flowchartSvgRef);
        if (el) el.innerHTML = flowchartMermaidSvg.value || '';
      } catch { }
      if (!flowchartMermaidSvg.value) errors.push('流程图: 渲染为空');
      return;
    }

    if (tab === 'ope') {
      if (!opeMermaidSvg.value) {
        try {
          opeMermaidSvg.value = await renderMermaidToSvg(opeMermaidText.value);
        } catch (err: any) {
          errors.push(`门控图: ${String(err?.message || err)}`);
        }
      }
      try {
        const el = await waitForEl(opeSvgRef);
        if (el) el.innerHTML = opeMermaidSvg.value || '';
      } catch { }
      if (!opeMermaidSvg.value) errors.push('门控图: 渲染为空');
    }
  } finally {
    flowLoading.value = false;
    if (errors.length) {
      flowRenderError.value = flowRenderError.value ? `${flowRenderError.value}；${errors.join('；')}` : errors.join('；');
    }
  }
}

async function openFlowDialog(action: string) {
  try {
    flowRenderError.value = '';
    flowDialogTitle.value = `${actionLabel(action)} - 调用流程图`;
    flowDialogTab.value = 'chart';
    debugForcePopup.value = true;
    showDebugOverlay(`openFlowDialog: ${action}`);

    flowMermaidText.value = '';
    flowchartMermaidText.value = '';
    opeMermaidText.value = '';
    opeMermaidText.value = '';

    flowMermaidSvg.value = '';
    flowchartMermaidSvg.value = '';
    opeMermaidSvg.value = '';
    flowSteps.value = [];
    currentStepIndex.value = -1;
    pauseFlow();

    flowDialogVisible.value = true;
    await nextTick();
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    showFlowOverlayFallback(flowDialogTitle.value, '已开启强制可见与回退覆盖层', '');
    updateDebugTopElement();

    try {
      flowMermaidText.value = buildFlowMermaid(action);
      flowchartMermaidText.value = buildFlowchartMermaid(action);
      opeMermaidText.value = getOpeMermaidText();
    } catch (e: any) {
      flowRenderError.value = String(e?.message || e) || '流程代码生成失败';
    }

    try {
      prepareFlowHighlight(flowchartMermaidText.value);
    } catch { }

    await nextTick();
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    try {
      if (flowSvgRef.value) flowSvgRef.value.innerHTML = '';
      if (flowchartSvgRef.value) flowchartSvgRef.value.innerHTML = '';
      if (opeSvgRef.value) opeSvgRef.value.innerHTML = '';
    } catch { }
    await ensureFlowTabRendered(flowDialogTab.value);
    showFlowOverlayFallback(flowDialogTitle.value, '回退层仍保持可见以确保显示', flowchartMermaidText.value || flowMermaidText.value || opeMermaidText.value);
    updateDebugTopElement();
    if (flowDialogTab.value === 'chart') {
      try {
        prepareFlowHighlight(flowchartMermaidText.value);
      } catch (e: any) {
        flowRenderError.value = String(e?.message || e) || '流程图高亮失败';
      }
    } else if (flowDialogTab.value === 'flow') {
      try {
        prepareFlowHighlight(flowMermaidText.value);
      } catch (e: any) {
        flowRenderError.value = String(e?.message || e) || '流程高亮失败';
      }
    } else {
      highlightReset();
    }
  } catch (e: any) {
    flowDialogVisible.value = true;
    flowRenderError.value = String(e?.message || e) || '流程弹窗初始化失败';
    showDebugOverlay(`openFlowDialog: ${action} (error)`);
    debugForcePopup.value = true;
    showFlowOverlayFallback(flowDialogTitle.value, '初始化异常，已强制显示回退层', '');
    updateDebugTopElement();
  }
}

watch(flowDialogVisible, (val) => {
  showDebugOverlay(val ? '弹窗状态变化: 显示' : '弹窗状态变化: 关闭');
  updateDebugTopElement();
});

function updateDebugTopElement() {
  try {
    if (typeof document === 'undefined') {
      debugTopElement.value = '';
      return;
    }
    const x = Math.max(0, Math.floor(window.innerWidth / 2));
    const y = Math.max(0, Math.floor(window.innerHeight / 2));
    const el = document.elementFromPoint(x, y);
    if (!el) {
      debugTopElement.value = '无';
      return;
    }
    const id = (el as HTMLElement).id ? `#${(el as HTMLElement).id}` : '';
    const cls = (el as HTMLElement).className && typeof (el as HTMLElement).className === 'string'
      ? '.' + (el as HTMLElement).className.split(/\s+/).filter(Boolean).join('.')
      : '';
    debugTopElement.value = `${el.tagName.toLowerCase()}${id}${cls}`;
  } catch {
    debugTopElement.value = '';
  }
}

watch(flowDialogTab, async () => {
  if (!flowDialogVisible.value) return;
  resetFlow();
  try {
    try {
      if (flowDialogTab.value === 'flow') prepareFlowHighlight(flowMermaidText.value);
      else if (flowDialogTab.value === 'chart') prepareFlowHighlight(flowchartMermaidText.value);
      else {
        flowSteps.value = [];
        currentStepIndex.value = -1;
      }
    } catch { }
    await nextTick();
    await ensureFlowTabRendered(flowDialogTab.value);
    if (flowDialogTab.value === 'flow') {
      try {
        prepareFlowHighlight(flowMermaidText.value);
      } catch (e: any) {
        flowRenderError.value = String(e?.message || e) || '流程高亮失败';
      }
      return;
    }
    if (flowDialogTab.value === 'chart') {
      try {
        prepareFlowHighlight(flowchartMermaidText.value);
      } catch (e: any) {
        flowRenderError.value = String(e?.message || e) || '流程图高亮失败';
      }
      return;
    }
    highlightReset();
  } catch (e: any) {
    flowRenderError.value = String(e?.message || e) || '流程弹窗切换失败';
  }
});

async function copyToClipboard(text: string) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch { }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch { }
}

function openEventDetail(ev: any) {
  eventDetailEvent.value = ev;
  eventDetailVisible.value = true;
}

function showDebugOverlay(text: string) {
  debugOverlayVisible.value = true;
  debugOverlayText.value = text;
  debugOverlayUpdatedAt.value = Date.now();
}

function setSpeed(n: number) {
  speedFactor.value = n;
  if (isPlaying.value) {
    pauseFlow();
    playFlow();
  }
}

function toggleHighlight() {
  highlightEnabled.value = !highlightEnabled.value;
  if (!highlightEnabled.value) {
    highlightReset();
  } else {
    if (currentStepIndex.value >= 0) {
      highlightStep(currentStepIndex.value);
    }
  }
}

function closeFlowDialog() {
  flowDialogVisible.value = false;
  debugForcePopup.value = false;
  hideFlowOverlayFallback();
  showDebugOverlay('关闭弹窗');
  updateDebugTopElement();
}

function injectFallbackStyles() {
  if (typeof document === 'undefined') return;
  if (fallbackStyleEl) return;
  const css = `
  #aidoll-flow-fallback {
    position: fixed;
    inset: 0;
    z-index: 2147483646;
    display: none;
    align-items: flex-start;
    justify-content: center;
    padding: 10vh 12px 24px 12px;
    background: rgba(2,6,23,0.72);
    backdrop-filter: blur(2px);
  }
  #aidoll-flow-fallback .box {
    width: min(980px, 94vw);
    max-height: 78vh;
    overflow: auto;
    background: rgba(15,23,42,0.92);
    border: 1px solid rgba(148,163,184,0.16);
    border-radius: 12px;
    box-shadow: 0 18px 48px rgba(0,0,0,0.45);
    color: #e5e7eb;
    padding: 12px 16px;
  }
  #aidoll-flow-fallback .hdr {
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid rgba(148,163,184,0.16);
    padding-bottom: 8px;
  }
  #aidoll-flow-fallback .ttl { font-size: 14px; font-weight: 700; }
  #aidoll-flow-fallback .close { border: 1px solid rgba(148,163,184,0.16); background: rgba(30,41,59,0.92); color: #e5e7eb; border-radius: 8px; width: 28px; height: 28px; cursor: pointer; }
  #aidoll-flow-fallback .msg { margin: 10px 0; font-size: 12px; color: #94a3b8; }
  #aidoll-flow-fallback pre { margin: 12px 0 0 0; max-height: 220px; overflow: auto; background: rgba(2,6,23,0.72); border: 1px solid rgba(148,163,184,0.18); border-radius: 8px; padding: 12px; font-size: 12px; line-height: 1.4; color: #e5e7eb; }
  `;
  const style = document.createElement('style');
  style.id = 'aidoll-flow-fallback-style';
  style.textContent = css;
  document.head.appendChild(style);
  fallbackStyleEl = style;
}

function ensureFallbackOverlay() {
  if (typeof document === 'undefined') return;
  if (fallbackOverlayEl && document.body.contains(fallbackOverlayEl)) return;
  const el = document.createElement('div');
  el.id = 'aidoll-flow-fallback';
  el.innerHTML = `
    <div class="box" role="dialog" aria-modal="true">
      <div class="hdr">
        <div class="ttl"></div>
        <button class="close" type="button" aria-label="关闭">×</button>
      </div>
      <div class="msg"></div>
      <div class="preview"></div>
    </div>
  `;
  document.body.appendChild(el);
  const btn = el.querySelector('.close') as HTMLButtonElement | null;
  if (btn) btn.onclick = () => hideFlowOverlayFallback();
  fallbackOverlayEl = el;
}

function showFlowOverlayFallback(title: string, message: string, preview?: string) {
  injectFallbackStyles();
  ensureFallbackOverlay();
  const el = fallbackOverlayEl;
  if (!el) return;
  const ttl = el.querySelector('.ttl') as HTMLElement | null;
  const msg = el.querySelector('.msg') as HTMLElement | null;
  const pv = el.querySelector('.preview') as HTMLElement | null;
  if (ttl) ttl.textContent = title || '流程弹窗';
  if (msg) msg.textContent = message || '';
  if (pv) {
    pv.innerHTML = '';
    if (preview && preview.trim()) {
      const pre = document.createElement('pre');
      pre.textContent = preview;
      pv.appendChild(pre);
    }
  }
  el.style.display = 'flex';
}

function hideFlowOverlayFallback() {
  const el = fallbackOverlayEl;
  if (!el) return;
  el.style.display = 'none';
}

function safeStringify(value: any): string {
  const shouldRedactKey = (key: string) => /pass(word)?|token|secret|cookie|authorization/i.test(key);
  try {
    return JSON.stringify(
      value,
      (k, v) => {
        if (typeof k === 'string' && k && shouldRedactKey(k)) return '[REDACTED]';
        if (typeof v === 'bigint') return String(v);
        if (typeof v === 'function') return '[Function]';
        if (v instanceof Error) {
          return {
            name: v.name,
            message: v.message,
            stack: typeof v.stack === 'string' ? v.stack : undefined,
          };
        }
        return v;
      },
      2
    );
  } catch {
    try {
      return String(value);
    } catch {
      return '[Unserializable]';
    }
  }
}

function onTestButton(action: string, payload?: any) {
  showDebugOverlay(`点击按钮: ${action}`);
  openFlowDialog(action);
  if (action === 'testProfileEdit' || action === 'testRhythmP21M04') {
    const targetUrl = action === 'testProfileEdit' ? P12_URL : P21_URL;
    pendingCmd.value = { action, payload };
    if (appUrl.value !== targetUrl) {
      appUrl.value = targetUrl;
      return;
    }
    handleIframeLoad();
    return;
  }
  sendCmd(action, payload);
}

// ==================== 高亮逻辑 ====================

function prepareFlowHighlight(code: string) {
  if (/^\s*sequenceDiagram\b/m.test(code)) {
    const participantMap = parseParticipants(code);
    flowSteps.value = parseSteps(code, participantMap);
  } else {
    const nodeLabelMap = parseFlowchartNodes(code);
    flowSteps.value = parseFlowchartSteps(code, nodeLabelMap);
  }
  currentStepIndex.value = -1;
  highlightReset();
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
    const id = m[1].trim();
    let label = m[2].trim();
    label = label.replace(/^\(\(/, '').replace(/\)\)$/, '');
    label = label.replace(/^\[/, '').replace(/\]$/, '');
    label = label.replace(/^\(/, '').replace(/\)$/, '');
    label = label.replace(/^\{/, '').replace(/\}$/, '');
    label = label.trim();
    if ((label.startsWith('"') && label.endsWith('"')) || (label.startsWith("'") && label.endsWith("'"))) {
      label = label.slice(1, -1).trim();
    }
    if (!label) continue;
    map[id] = label;
  }
  return map;
}

function parseFlowchartSteps(code: string, nodeLabelMap: Record<string, string>): FlowStep[] {
  const out: FlowStep[] = [];
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    const m1 = /^([A-Za-z0-9_]+)\s*--\s*"([^"]+)"\s*-->\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (m1) {
      const from = m1[1].trim();
      const label = m1[2].trim();
      const to = m1[3].trim();
      out.push({
        from,
        to,
        label,
        fromLabel: nodeLabelMap[from] ?? from,
        toLabel: nodeLabelMap[to] ?? to,
      });
      continue;
    }

    const mPipe = /^([A-Za-z0-9_]+)\s*-+>\s*\|\s*([^|]+?)\s*\|\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (mPipe) {
      const from = mPipe[1].trim();
      const label = mPipe[2].trim();
      const to = mPipe[3].trim();
      out.push({
        from,
        to,
        label,
        fromLabel: nodeLabelMap[from] ?? from,
        toLabel: nodeLabelMap[to] ?? to,
      });
      continue;
    }

    const m2 = /^([A-Za-z0-9_]+)\s*-->\s*([A-Za-z0-9_]+)\s*$/.exec(t);
    if (m2) {
      const from = m2[1].trim();
      const to = m2[2].trim();
      out.push({
        from,
        to,
        label: '',
        fromLabel: nodeLabelMap[from] ?? from,
        toLabel: nodeLabelMap[to] ?? to,
      });
      continue;
    }
  }
  return out;
}

function findFlowchartEdgeByStep(root: Element, idx: number, step: FlowStep) {
  const normalizeText = (s: string) => s.replace(/\s+/g, ' ').trim();
  const edgePaths = Array.from(root.querySelectorAll('g.edgePath'));
  const edgeLabels = Array.from(root.querySelectorAll('g.edgeLabel'));

  const labelKey = normalizeText(step.label);

  if (labelKey) {
    for (let i = 0; i < edgeLabels.length; i++) {
      const g = edgeLabels[i];
      const txt = g.querySelector('text');
      const content = normalizeText(txt?.textContent ?? '');
      if (!content) continue;
      if (!content.includes(labelKey)) continue;

      const edgeLabel = g;
      const labelId = edgeLabel.getAttribute('id') ?? '';
      const baseId = labelId.replace(/-?text$/i, '');
      const edgePathById = baseId
        ? edgePaths.find(p => {
          const pid = p.getAttribute('id') ?? '';
          return pid === baseId || pid.startsWith(baseId);
        })
        : undefined;
      const edgePath = edgePathById ?? edgePaths[i] ?? null;
      return { edgePath, edgeLabel };
    }
  }

  const fromKey = String(step.from ?? '').trim();
  const toKey = String(step.to ?? '').trim();
  const edgePathByFromTo = edgePaths.find(p => {
    const pid = (p.getAttribute('id') ?? '').toUpperCase();
    if (!pid) return false;
    const f = fromKey.toUpperCase();
    const t = toKey.toUpperCase();
    const fi = pid.indexOf(f);
    const ti = pid.indexOf(t);
    return fi >= 0 && ti >= 0 && fi < ti;
  });
  if (edgePathByFromTo) {
    return { edgePath: edgePathByFromTo, edgeLabel: null };
  }

  return { edgePath: edgePaths[idx] ?? null, edgeLabel: edgeLabels[idx] ?? null };
}

function parseParticipants(code: string): Record<string, string> {
  const map: Record<string, string> = {};
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    // participant X as Label
    const m = /^participant\s+([A-Za-z0-9_]+)\s+as\s+(.+)$/.exec(t);
    if (m) {
      map[m[1].trim()] = m[2].trim();
      continue;
    }
    // participant Label
    const m2 = /^participant\s+(.+)$/.exec(t);
    if (m2) {
      const label = m2[1].trim();
      map[label] = label;
    }
  }
  return map;
}

function parseSteps(code: string, pmap: Record<string, string>): FlowStep[] {
  const out: FlowStep[] = [];
  const lines = code.split('\n');
  for (const line of lines) {
    const t = line.trim();
    // A->>B: msg 或 A-->>B: msg
    const m = /^([A-Za-z0-9_]+)\s*-\S*>\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/.exec(t);
    if (!m) continue;
    const from = m[1].trim();
    const to = m[2].trim();
    const label = m[3].trim();
    out.push({
      from,
      to,
      label,
      fromLabel: pmap[from] ?? from,
      toLabel: pmap[to] ?? to,
    });
  }
  return out;
}

function highlightReset() {
  const roots: Element[] = [];
  const r1 = flowSvgRef.value?.querySelector('svg');
  const r2 = flowchartSvgRef.value?.querySelector('svg');
  if (r1) roots.push(r1);
  if (r2) roots.push(r2);
  for (const root of roots) {
    root.querySelectorAll('.aidoll-highlight-edge').forEach(el => el.classList.remove('aidoll-highlight-edge'));
    root.querySelectorAll('.aidoll-highlight-node').forEach(el => el.classList.remove('aidoll-highlight-node'));
    root.querySelectorAll('[data-aidoll-prev-style]').forEach(el => {
      const prev = (el as any)?.dataset?.aidollPrevStyle;
      if (typeof prev === 'string' && prev) {
        el.setAttribute('style', prev);
      } else {
        el.removeAttribute('style');
      }
      try { delete (el as any).dataset.aidollPrevStyle; } catch { }
    });
  }
}

function getActiveSvgRoot(): Element | null {
  if (flowDialogTab.value === 'flow') return flowSvgRef.value?.querySelector('svg') ?? null;
  if (flowDialogTab.value === 'chart') return flowchartSvgRef.value?.querySelector('svg') ?? null;
  return null;
}

function highlightStep(idx: number) {
  const root = getActiveSvgRoot();
  if (!root) return;
  highlightReset();
  if (idx < 0 || idx >= flowSteps.value.length) return;
  if (!highlightEnabled.value) return;
  const step = flowSteps.value[idx];

  const rememberAndSet = (el: Element, key: string, value: string) => {
    const anyEl = el as any;
    if (anyEl?.dataset && anyEl.dataset.aidollPrevStyle === undefined) {
      anyEl.dataset.aidollPrevStyle = el.getAttribute('style') || '';
    }
    try {
      (el as any).style?.setProperty?.(key, value, 'important');
    } catch { }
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
    const tag = scope.tagName.toLowerCase();
    if (tag === 'rect' || tag === 'polygon' || tag === 'path' || tag === 'ellipse' || tag === 'circle') {
      rememberAndSet(scope, 'stroke', nodeStroke);
      rememberAndSet(scope, 'stroke-width', '4px');
      rememberAndSet(scope, 'fill', nodeFill);
      rememberAndSet(scope, 'filter', `drop-shadow(0 0 8px ${nodeShadow})`);
    }
    if (tag === 'text' || tag === 'tspan') {
      rememberAndSet(scope, 'fill', nodeText);
      rememberAndSet(scope, 'font-weight', '700');
      rememberAndSet(scope, 'filter', `drop-shadow(0 0 8px ${nodeShadow})`);
    }
  };

  const findMessageGroupByIndex = (kind: 'Text' | 'Line', i: number): Element | null => {
    const a = root.querySelector(`g.message${kind}${i}`);
    if (a) return a as any;
    const b = root.querySelector(`g[class*="message${kind}${i}"]`);
    if (b) return b as any;
    return null;
  };

  const normalizeText = (s: string) => s.replace(/\s+/g, ' ').trim();

  if (flowDialogTab.value === 'chart') {
    const found = findFlowchartEdgeByStep(root, idx, step);
    if (found.edgePath) applyEdgeHighlight(found.edgePath);
    if (found.edgeLabel) applyEdgeHighlight(found.edgeLabel);

    const targetNodeLabels = new Set([normalizeText(step.fromLabel), normalizeText(step.toLabel)]);
    const nodeGroups = Array.from(root.querySelectorAll('g.node'));
    for (const g of nodeGroups) {
      const t = g.querySelector('text');
      if (!t) continue;
      const content = normalizeText(t.textContent ?? '');
      if (!targetNodeLabels.has(content)) continue;
      applyNodeHighlight(g);
    }
    return;
  }

  const msgTextByIdx = findMessageGroupByIndex('Text', idx);
  const msgLineByIdx = findMessageGroupByIndex('Line', idx);

  if (msgLineByIdx) applyEdgeHighlight(msgLineByIdx);
  if (msgTextByIdx) applyEdgeHighlight(msgTextByIdx);

  const highlightByClassIndex = () => {
    const lineKeys = [
      `.messageLine${idx}`,
      `[class*="messageLine${idx}"]`,
      `#messageLine${idx}`,
    ];
    const textKeys = [
      `.messageText${idx}`,
      `[class*="messageText${idx}"]`,
      `#messageText${idx}`,
    ];
    for (const key of lineKeys) {
      root.querySelectorAll(`${key}, ${key} path, ${key} line, ${key} polygon`).forEach(el => applyEdgeHighlight(el));
    }
    for (const key of textKeys) {
      root.querySelectorAll(`${key}, ${key} text, ${key} tspan`).forEach(el => applyEdgeHighlight(el));
    }
  };
  highlightByClassIndex();

  if (!msgTextByIdx && !msgLineByIdx) {
    const msgGroups = Array.from(root.querySelectorAll('g[class*="message"]'));
    const textGroups = msgGroups.filter(g => !!g.querySelector('text'));
    let targetTextGroup: Element | null = textGroups[idx] ?? null;
    if (!targetTextGroup) {
      for (const g of textGroups) {
        const txt = g.querySelector('text');
        if (txt && (txt.textContent ?? '').includes(step.label)) {
          targetTextGroup = g;
          break;
        }
      }
    }
    if (targetTextGroup) applyEdgeHighlight(targetTextGroup);
  }

  // 高亮参与者节点：通过显示名称匹配
  const targetActorLabels = new Set([normalizeText(step.fromLabel), normalizeText(step.toLabel)]);
  const textEls = Array.from(root.querySelectorAll('text'));
  for (const t of textEls) {
    const content = normalizeText(t.textContent ?? '');
    if (!targetActorLabels.has(content)) continue;
    applyNodeHighlight(t);
    let container: Element | null = t;
    for (let i = 0; i < 5 && container; i++) {
      if (container.querySelector && container.querySelector('rect')) break;
      container = container.parentElement;
    }
    const rect = (container && container.querySelector) ? container.querySelector('rect') : null;
    if (rect) {
      applyNodeHighlight(rect);
      if (rect.parentElement) applyNodeHighlight(rect.parentElement);
    } else if (t.parentElement) {
      const prev = t.parentElement.previousElementSibling;
      if (prev && prev.tagName.toLowerCase() === 'rect') applyNodeHighlight(prev);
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
  if (prevIdx >= 0) {
    highlightStep(prevIdx);
  } else {
    highlightReset();
  }
}

function resetFlow() {
  isPlaying.value = false;
  if (playTimer !== null) {
    clearInterval(playTimer);
    playTimer = null;
  }
  currentStepIndex.value = -1;
  highlightReset();
}

function playFlow() {
  if (isPlaying.value || flowSteps.value.length === 0) return;
  isPlaying.value = true;

  if (currentStepIndex.value < 0) {
    stepNext();
  } else {
    highlightStep(currentStepIndex.value);
  }

  const baseMs = 1200;
  const stepMs = Math.max(200, Math.round(baseMs / (speedFactor.value || 1)));
  playTimer = window.setInterval(() => {
    if (currentStepIndex.value >= flowSteps.value.length - 1) {
      pauseFlow();
      return;
    }
    stepNext();
  }, stepMs);
}

function pauseFlow() {
  isPlaying.value = false;
  if (playTimer !== null) {
    clearInterval(playTimer);
    playTimer = null;
  }
}
function formatTime(ts: number): string {
  const d = new Date(ts);
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  const s = String(d.getSeconds()).padStart(2, '0');
  const ms = String(d.getMilliseconds()).padStart(3, '0');
  return `${h}:${m}:${s}.${ms}`;
}

function exportActiveSvg() {
  try {
    const root = getActiveSvgRoot();
    if (!root) return;
    const svg = root.outerHTML;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const title = (flowDialogTitle.value || '流程图').replace(/[^\u4e00-\u9fa5A-Za-z0-9_-]+/g, '_');
    a.download = `${title}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch { }
}

onMounted(() => {
  window.addEventListener('message', handleMessage);
});

onBeforeUnmount(() => {
  window.removeEventListener('message', handleMessage);
  if (eventsFlushTimer !== null) {
    window.clearTimeout(eventsFlushTimer);
    eventsFlushTimer = null;
  }
  eventsBuffer = [];
});
</script>

<style scoped>
:global(:root) {
  --obs-bg: #0b1020;
  --obs-panel: rgba(15, 23, 42, 0.92);
  --obs-panel-2: rgba(2, 6, 23, 0.55);
  --obs-border: rgba(148, 163, 184, 0.16);
  --obs-text: #e5e7eb;
  --obs-muted: #94a3b8;
  --obs-muted-2: rgba(148, 163, 184, 0.7);
  --obs-accent: #60a5fa;
  --obs-accent-2: rgba(96, 165, 250, 0.18);
  --obs-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  --obs-radius: 12px;
  --obs-radius-sm: 10px;
  --obs-row-hover: rgba(96, 165, 250, 0.08);
  --obs-focus: rgba(96, 165, 250, 0.9);

  --obs-code-bg: rgba(2, 6, 23, 0.72);
  --obs-code-border: rgba(148, 163, 184, 0.18);
  --obs-code-text: #e5e7eb;

  --obs-hl-edge: #ffd54f;
  --obs-hl-edge-text: #ffe082;
  --obs-hl-edge-shadow: rgba(255, 213, 79, 0.9);
  --obs-hl-node: #64b5f6;
  --obs-hl-node-text: #90caf9;
  --obs-hl-node-shadow: rgba(100, 181, 246, 0.95);
  --obs-hl-node-fill: rgba(100, 181, 246, 0.18);
}

@media (prefers-color-scheme: light) {
  :global(:root) {
    --obs-bg: #f8fafc;
    --obs-panel: rgba(255, 255, 255, 0.92);
    --obs-panel-2: rgba(248, 250, 252, 0.75);
    --obs-border: rgba(2, 6, 23, 0.12);
    --obs-text: #0f172a;
    --obs-muted: #475569;
    --obs-muted-2: rgba(71, 85, 105, 0.72);
    --obs-shadow: 0 12px 28px rgba(2, 6, 23, 0.12);
    --obs-row-hover: rgba(37, 99, 235, 0.08);
    --obs-focus: rgba(37, 99, 235, 0.85);

    --obs-code-bg: #f1f5f9;
    --obs-code-border: rgba(2, 6, 23, 0.12);
    --obs-code-text: #0f172a;

    --obs-hl-edge: #f97316;
    --obs-hl-edge-text: #9a3412;
    --obs-hl-edge-shadow: rgba(249, 115, 22, 0.85);
    --obs-hl-node: #2563eb;
    --obs-hl-node-text: #1d4ed8;
    --obs-hl-node-shadow: rgba(37, 99, 235, 0.65);
    --obs-hl-node-fill: rgba(37, 99, 235, 0.12);
  }
}

.observer-page {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background:
    radial-gradient(1200px 800px at 15% -10%, rgba(96, 165, 250, 0.18), transparent 55%),
    radial-gradient(900px 600px at 90% 20%, rgba(124, 58, 237, 0.14), transparent 55%),
    var(--obs-bg);
  color: var(--obs-text);
}

.observer-left {
  flex: 3;
  border-right: 1px solid var(--obs-border);
  background: rgba(2, 6, 23, 0.65);
}

.observer-iframe {
  width: 100%;
  height: 100%;
}

.observer-right {
  flex: 2;
  display: flex;
  flex-direction: column;
  min-width: 460px;
}

.observer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--obs-border);
  background: var(--obs-panel);
  backdrop-filter: blur(10px);
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}

.title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0.2px;
}

.subtitle {
  font-size: 12px;
  color: var(--obs-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-icon {
  display: inline-block;
  vertical-align: middle;
  margin-right: 6px;
}
.obs-btn {
  border: 1px solid var(--obs-border);
  border-radius: 8px;
  padding: 6px 10px;
  background: rgba(15, 23, 42, 0.35);
  color: var(--obs-text);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 650;
  line-height: 1;
}
.obs-btn:hover {
  background: rgba(96, 165, 250, 0.12);
  border-color: rgba(96, 165, 250, 0.35);
}
.obs-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.obs-btn--sm {
  padding: 6px 10px;
  font-size: 12px;
}
.obs-btn--plain {
  background: transparent;
}
.obs-btn--primary {
  border-color: rgba(96, 165, 250, 0.55);
  background: rgba(96, 165, 250, 0.18);
}
.obs-btn--danger {
  border-color: rgba(251, 113, 133, 0.55);
  background: rgba(251, 113, 133, 0.16);
}
.obs-btn--warning {
  border-color: rgba(251, 191, 36, 0.55);
  background: rgba(251, 191, 36, 0.16);
}
.obs-btn--success {
  border-color: rgba(34, 197, 94, 0.55);
  background: rgba(34, 197, 94, 0.14);
}
.obs-btn--info {
  border-color: rgba(148, 163, 184, 0.45);
  background: rgba(148, 163, 184, 0.12);
}

.observer-panel {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.observer-controls {
  padding: 12px 16px;
  border-bottom: 1px solid var(--obs-border);
  background: var(--obs-panel-2);
}

.control-group {
  padding: 12px;
  border: 1px solid var(--obs-border);
  border-radius: var(--obs-radius-sm);
  background: rgba(15, 23, 42, 0.35);
}

@media (prefers-color-scheme: light) {
  .control-group {
    background: rgba(255, 255, 255, 0.7);
  }
}

.control-group + .control-group {
  margin-top: 12px;
}

.control-group-title {
  font-size: 12px;
  font-weight: 650;
  color: var(--obs-muted);
  margin-bottom: 8px;
}

.control-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
}

.mermaid-actions {
  display: flex;
  justify-content: flex-end;
  padding: 0 0 8px 0;
}

.mermaid-preview {
  max-height: 520px;
  overflow: auto;
  background: var(--obs-code-bg);
  border: 1px solid var(--obs-code-border);
  border-radius: var(--obs-radius-sm);
  padding: 12px;
  box-shadow: var(--obs-shadow);
}
.mermaid-preview :deep(svg) {
  pointer-events: none;
}
.flow-error {
  margin: 0 0 10px 0;
  padding: 8px 12px;
  border: 1px solid rgba(251, 113, 133, 0.45);
  border-radius: var(--obs-radius-sm);
  color: #fb7185;
  background: rgba(251, 113, 133, 0.12);
}

.flow-loading {
  margin: 0 0 10px 0;
  padding: 8px 12px;
  border: 1px solid rgba(96, 165, 250, 0.35);
  border-radius: var(--obs-radius-sm);
  color: var(--obs-text);
  background: rgba(96, 165, 250, 0.12);
}
.obs-tabs {
  display: flex;
  gap: 6px;
  padding: 0 0 10px 0;
}

.obs-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483600;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 10vh 12px 24px 12px;
  overflow: auto;
  background: rgba(2, 6, 23, 0.62);
  backdrop-filter: blur(2px);
  visibility: visible !important;
  opacity: 1 !important;
  pointer-events: auto !important;
}
.obs-debug-overlay {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 2147483100;
  padding: 10px 12px;
  border: 1px solid rgba(34, 197, 94, 0.5);
  border-radius: 10px;
  background: rgba(6, 78, 59, 0.92);
  color: #dcfce7;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  max-width: min(420px, 92vw);
  pointer-events: none;
}
.obs-debug-title {
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 6px;
}
.obs-debug-line {
  font-size: 12px;
  line-height: 1.4;
  margin: 2px 0;
  word-break: break-all;
}

.obs-modal {
  width: min(980px, 94vw);
  max-height: 78vh;
  overflow: auto;
  background: var(--obs-panel);
  border: 1px solid var(--obs-border);
  border-radius: var(--obs-radius);
  box-shadow: var(--obs-shadow);
  padding: 12px 16px;
}
.obs-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 0 10px 0;
  border-bottom: 1px solid var(--obs-border);
}
.obs-dialog-title {
  font-size: 14px;
  font-weight: 650;
}
.obs-dialog-close {
  border: 1px solid var(--obs-border);
  background: var(--obs-panel-2);
  color: var(--obs-text);
  border-radius: 8px;
  width: 28px;
  height: 28px;
  cursor: pointer;
}
.obs-tab {
  border: 1px solid var(--obs-border);
  border-radius: 6px;
  padding: 4px 10px;
  background: var(--obs-panel);
  color: var(--obs-text);
  cursor: pointer;
}
.obs-tab[data-active='true'] {
  border-color: var(--obs-focus);
  box-shadow: 0 0 0 1px var(--obs-focus) inset;
}

.mermaid-code {
  margin: 12px 0 0 0;
  max-height: 220px;
  overflow: auto;
  background: var(--obs-code-bg);
  border: 1px solid var(--obs-code-border);
  border-radius: var(--obs-radius-sm);
  padding: 12px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--obs-code-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
}

.flow-playbar {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 0 0 8px 0;
}
.playbar-tools {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  margin-left: 6px;
}
.playbar-label {
  color: var(--obs-muted);
  font-size: 12px;
  margin-right: 2px;
}
.obs-btn[data-active='true'] {
  border-color: var(--obs-focus);
  box-shadow: 0 0 0 1px var(--obs-focus) inset;
}
.playbar-info {
  margin-left: 8px;
  color: var(--obs-muted);
  font-size: 12px;
}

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

.observer-events {
  flex: 1;
  overflow-y: auto;
  font-size: 12px;
}

.event-head {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: 180px 120px 72px 1fr 92px;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--obs-border);
  background: var(--obs-panel);
  backdrop-filter: blur(10px);
}

.event-head .h {
  color: var(--obs-muted);
  font-size: 12px;
  font-weight: 650;
}

.events-empty {
  display: grid;
  place-items: center;
  gap: 6px;
  padding: 28px 12px;
  color: var(--obs-muted);
}

.empty-visual {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  color: var(--obs-muted-2);
  border: 1px solid var(--obs-border);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.25);
}

@media (prefers-color-scheme: light) {
  .empty-visual {
    background: rgba(255, 255, 255, 0.65);
  }
}

.empty-title {
  font-size: 13px;
  font-weight: 650;
  color: var(--obs-text);
}

.empty-desc {
  font-size: 12px;
  color: var(--obs-muted);
}

.event-row {
  width: 100%;
  display: grid;
  grid-template-columns: 180px 120px 72px 1fr 92px;
  gap: 8px;
  padding: 10px 12px;
  border: 0;
  border-bottom: 1px solid var(--obs-border);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.event-row:nth-of-type(2n) {
  background-color: rgba(15, 23, 42, 0.18);
}

.event-row:hover {
  background-color: var(--obs-row-hover);
}

.event-row:focus-visible {
  outline: 2px solid var(--obs-focus);
  outline-offset: -2px;
  border-radius: 6px;
}

.route {
  color: var(--obs-accent);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.time {
  color: var(--obs-muted);
  font-variant-numeric: tabular-nums;
}

.type {
  color: var(--obs-muted);
}

.name {
  color: var(--obs-text);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
  line-height: 1.3;
}

.status {
  justify-self: end;
  align-self: start;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 650;
  border: 1px solid transparent;
}

.status[data-status='success'] {
  color: #22c55e;
  background: rgba(34, 197, 94, 0.12);
  border-color: rgba(34, 197, 94, 0.22);
}

.status[data-status='failure'],
.status[data-status='failed'],
.status[data-status='rejected'] {
  color: #fb7185;
  background: rgba(251, 113, 133, 0.12);
  border-color: rgba(251, 113, 133, 0.22);
}

.status[data-status='running'] {
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.12);
  border-color: rgba(251, 191, 36, 0.22);
}

.event-detail-header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  padding: 0 0 10px 0;
}

.event-detail-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 16px;
  min-width: 560px;
}

.meta-row {
  display: flex;
  gap: 10px;
  align-items: baseline;
  font-size: 12px;
}

.meta-row .k {
  color: var(--obs-muted);
  width: 40px;
  flex: 0 0 auto;
}

.meta-row .v {
  color: var(--obs-text);
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.event-detail-actions {
  display: flex;
  justify-content: flex-end;
  flex: 0 0 auto;
}

.event-detail-pre {
  margin: 0;
  max-height: 560px;
  overflow: auto;
  background: var(--obs-code-bg);
  border: 1px solid var(--obs-code-border);
  border-radius: var(--obs-radius-sm);
  padding: 12px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--obs-code-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
}

.event-detail-console {
  margin: 0 0 10px 0;
  max-height: 320px;
  overflow: auto;
  background: var(--obs-code-bg);
  border: 1px solid var(--obs-code-border);
  border-radius: var(--obs-radius-sm);
  padding: 12px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--obs-code-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  white-space: pre-wrap;
  word-break: break-word;
}

@media (max-width: 980px) {
  .observer-page {
    flex-direction: column;
  }
  .observer-left {
    flex: 0 0 auto;
    height: 52vh;
    border-right: 0;
    border-bottom: 1px solid var(--obs-border);
  }
  .observer-right {
    min-width: 0;
  }
  .event-head,
  .event-row {
    grid-template-columns: 160px 112px 64px 1fr 88px;
  }
}
</style>
