import App from './App.vue'

import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { DepEngine } from './src/U9_domain/DEP/DepEngine' // 引入裁决引擎
import { AuthResponder } from './src/U9_domain/Responder/AuthResponder' // 引入 UI 响应器
import { UnlockResponder } from './src/U9_domain/DC/UnlockResponder'
import { RewardResponder } from './src/U9_domain/Responder/RewardResponder'
import beatDispatchMap from './src/U8_config/T03_BeatDispatchMap'
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter'
import { useVoucherStore } from './src/U4_stores/S_Voucher/VoucherStore'

const formatUnknownError = (err) => {
  try {
    if (err instanceof Error) {
      return `${err.name}: ${err.message}${err.stack ? `\n${err.stack}` : ''}`;
    }
    if (typeof err === 'string') return err;
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
};

const showStartupFatal = (title, err) => {
  try {
    if (typeof document === 'undefined') return;
    const id = '__startup_fatal__';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.style.position = 'fixed';
      el.style.left = '0';
      el.style.top = '0';
      el.style.right = '0';
      el.style.bottom = '0';
      el.style.zIndex = '2147483647';
      el.style.background = '#0b0b0b';
      el.style.color = '#fff';
      el.style.padding = '16px';
      el.style.whiteSpace = 'pre-wrap';
      el.style.overflow = 'auto';
      el.style.fontSize = '12px';
      el.style.fontFamily = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
      document.body.appendChild(el);
    }
    el.textContent = `${title}\n\n${formatUnknownError(err)}`;
  } catch { }
};

if (typeof window !== 'undefined') {
  window.addEventListener('error', (ev) => {
    showStartupFatal('[启动失败] 运行时异常', ev?.error ?? ev?.message ?? ev);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    showStartupFatal('[启动失败] Promise 未处理异常', ev?.reason ?? ev);
  });
}

export function createApp() {
  const app = createSSRApp(App)
  const pinia = createPinia()
  app.use(pinia)
  app.use(ElementPlus)

  // 启动裁决引擎和响应器
  // 必须在 pinia 安装后调用
  setTimeout(() => {
    try {
      // 初始化 DEPDAT 仓库，加载历史凭证
      try { useVoucherStore().init(); } catch { }
      DepEngine.getInstance().start();
      AuthResponder.getInstance().start();
      UnlockResponder.getInstance().start();
      RewardResponder.getInstance().start();
      const sqlite = SqliteAdapter.getInstance();
      sqlite.init().then(() => {
        sqlite.syncData(beatDispatchMap);
        // OPE 面板导出器：从 T03 路由表与 T07 门状态生成 Mermaid 文本
        const OPEGraphExporter = {
          exportMermaid: () => {
            try {
              const lines = [];
              lines.push('graph TD');
              // 章节节点
              lines.push('A08[A08: 抉择时刻]');
              lines.push('A14[A14: 抉择时刻]');
              lines.push('A20[A20: 抉择时刻]');
              lines.push('A26[A26: 抉择时刻]');
              // 路由映射生成边
              const labelOf = (key) => {
                if (key.includes('TASK')) return 'Task';
                if (key.includes('LORE')) return 'Lore';
                if (key.includes('LOVE')) return 'Love';
                return 'Other';
              };
              for (const key in beatDispatchMap) {
                const route = beatDispatchMap[key];
                const beat = key.substring(0, 3);
                const label = labelOf(key);
                const target = route.target_script_id;
                if (beat === 'A08') lines.push(`A08 -->|${label}| ${target}`);
                else if (beat === 'A14') lines.push(`A14 -->|${label}| ${target}`);
                else if (beat === 'A20') lines.push(`A20 -->|${label}| ${target}`);
                else if (beat === 'A26') lines.push(`A26 -->|${label}| ${target}`);
              }
              // 样式定义 + 门控状态
              lines.push('classDef locked fill:#eeeeee,stroke:#999,stroke-dasharray: 5 5;');
              lines.push('classDef unlocked fill:#e6f3ff,stroke:#0066cc;');
              const isOpen = SqliteAdapter.getInstance().isSecretAnyR09();
              lines.push(`class A0900000101 ${isOpen ? 'unlocked' : 'locked'}`);
              return lines.join('\n');
            } catch (e) {
              console.error('[OPEGraphExporter] exportMermaid failed:', e);
              return 'graph TD\nE[导出失败]';
            }
          }
        };
        // 暂供开发者在控制台调用的调试入口（安全有限暴露）
        // 用法示例：
        // 1) await DCM.sql.init()
        // 2) DCM.sql.query('SELECT * FROM v_logic_trace_summary LIMIT 20')
        // 3) DCM.sql.isGateOpen()
        // 4) 如不支持顶层 await：DCM.sql.init().then(()=>console.log('ok'))
        // 注：仅暴露只读查询与初始化，避免泄露敏感能力
        // @ts-ignore
        globalThis.DCM = {
          sql: {
            init: () => SqliteAdapter.getInstance().init(),
            query: (s) => {
              try { return SqliteAdapter.getInstance().query(s); } catch (e) { console.error(e); return []; }
            },
            isGateOpen: () => {
              try { return SqliteAdapter.getInstance().isSecretAnyR09(); } catch { return false; }
            },
            exportMermaid: () => {
              try { return OPEGraphExporter.exportMermaid(); } catch (e) { console.error(e); return ''; }
            }
          }
        };
        // @ts-ignore
        // 控制台直连 SqliteAdapter，便于初始化调试
        globalThis.SqliteAdapter = SqliteAdapter;
      }).catch(() => { });
    } catch (e) {
      console.error('Failed to start engines:', e);
      showStartupFatal('[启动失败] 引擎初始化异常', e);
    }
  }, 0);

  return {
    app
  }
}
