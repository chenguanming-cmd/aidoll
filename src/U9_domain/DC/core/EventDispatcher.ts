// 事件分发器（Day 3骨架提前）：把真实页面事件映射为表单触发器，并生成/执行指令
// 说明：这里先实现最小可用版本，支持常见事件与多候选触发文本的匹配尝试

import type { RuntimeContext } from '../types/RuntimeContext';
import type { PreloadCommand } from '../command/PreloadCommand';
import { CommandExecutor } from './CommandExecutor';

// 工具：对多个触发器进行分发
function dispatchTriggers(triggers: string[], ctx: RuntimeContext): void {
  for (const t of triggers) {
    void CommandExecutor.getInstance().dispatch(t, ctx);
  }
}

// 内部触发器匹配逻辑（替代原 TriggerMatcher.ts）
function matchTriggers(event: string, payload?: { pageCode?: string; stateCode?: string; optionCode?: string; componentCode?: string }): string[] {
  const triggers: string[] = [];
  const page = payload?.pageCode;
  const state = payload?.stateCode;
  const option = payload?.optionCode;
  const component = payload?.componentCode;

  switch (event) {
    case 'appLaunch':
      triggers.push('App.onLaunch');
      break;
    case 'loginSuccess':
      triggers.push('P_0 登录成功', 'P_0 加载完毕', 'App.onLoginSuccess');
      break;
    case 'routeEnter':
      if (page) {
        triggers.push(`${page} onShow`, `${page} 挂载后立即触发`);
      }
      break;
    case 'gameStateChange':
      if (state) triggers.push(state);
      break;
    case 'storyChoice':
      if (option) triggers.push(option);
      break;
    case 'componentClick':
      if (component) {
        triggers.push(`点击 "${component}"`, `${component} 点击`);
      }
      break;
    default:
      triggers.push(event);
      break;
  }
  return Array.from(new Set(triggers)).filter(t => t && t.trim().length > 0);
}

// 事件：登录成功
export function emitLoginSuccess(ctx: RuntimeContext): void {
  const triggers = ['P_0 登录成功', 'P_0 加载完毕', 'App.onLoginSuccess'];
  dispatchTriggers(triggers, ctx);
}

// 事件：路由进入
export function emitRouteEnter(pageCode: string, ctx: RuntimeContext): void {
  const triggers = [`${pageCode} onShow`, `${pageCode} 挂载后立即触发`];
  dispatchTriggers(triggers, ctx);
}

// 事件：剧情状态变化
export function emitGameStateChange(stateCode: string, ctx: RuntimeContext): void {
  dispatchTriggers([stateCode], ctx);
}

// 事件：分支选项
export function emitStoryChoice(optionCode: string, ctx: RuntimeContext): void {
  dispatchTriggers([optionCode], ctx);
}

// 事件：组件点击
export function emitComponentClick(componentCode: string, ctx: RuntimeContext): void {
  const triggers = [`点击 "${componentCode}"`, `${componentCode} 点击`];
  dispatchTriggers(triggers, ctx);
}

// 通用分发入口
export function dispatch(
  event: string,
  ctx: RuntimeContext,
  payload?: { pageCode?: string; stateCode?: string; optionCode?: string; componentCode?: string }
): void {
  const triggers = matchTriggers(event, payload);
  dispatchTriggers(triggers, ctx);
}

// 默认上下文工厂
export function getDefaultContext(): RuntimeContext {
  return {
    deviceTier: 'high',
    network: 'wifi',
    isForeground: true,
    bandwidthBudgetKBps: 1024
  };
}