
// 指令执行器（Day 3骨架提前）：通用化资源预加载
// 目标：消费 CommandBuilder 输出，基于 AssetResolver 实现通用预加载

import type { PreloadCommand } from '../command/PreloadCommand';
import { createMeta } from '../command/PreloadCommand';
import { getPackById, getPacksByTrigger, getNCsByTrigger } from './Registry';
import { LoadStrategy } from '../strategy/LoadStrategy';
import { callFetchUserData } from '@/U3_api/user';
import { StoryApi } from '@/U3_api/P_2/A_Story';
import { dispatch as dispatchEvent } from './EventDispatcher';
import { getDefaultContext } from './ContextProvider';
import type { RuntimeContext } from '../types/RuntimeContext';
import { AssetResolver } from './AssetResolver';
import { CacheManager } from './CacheManager';
import { CacheStrategy } from '../strategy/CacheStrategy';
import { WasmAdapter } from './WasmAdapter';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

type PackState = 'scheduled' | 'running' | 'canceled' | 'unloaded';
type NCState = 'scheduled' | 'running' | 'canceled' | 'unloaded';

const packStates: Map<string, PackState> = new Map();
const ncStates: Map<string, NCState> = new Map();

export class CommandExecutor {
  private static instance: CommandExecutor;

  private constructor() { }

  public static getInstance(): CommandExecutor {
    if (!CommandExecutor.instance) {
      CommandExecutor.instance = new CommandExecutor();
    }
    return CommandExecutor.instance;
  }

  // [Day 5] WASM 开关
  public useWasm = true;

  // 触发器入口：接收外部事件，查找匹配的 Pack/NC 并执行加载
  public async dispatch(trigger: string, ctx?: RuntimeContext): Promise<void> {
    console.log(`[CommandExecutor] dispatch trigger=${trigger}`);
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'command_dispatch',
      status: 'running',
      data: { trigger }
    });

    const context = ctx ?? getDefaultContext();

    if (trigger === 'P_6 onShow') {
      try {
        void CommandExecutor.handlePackLevelLogic('Pack_6', context);
      } catch { }
    }

    if (this.useWasm) {
      // WASM 模式
      const adapter = WasmAdapter.getInstance();
      // 确保初始化
      // @ts-ignore
      if (!adapter.exports) await adapter.init();

      const commands = adapter.dispatch(trigger, context);
      if (commands.length > 0) {
        console.log(`[CommandExecutor] WASM generated ${commands.length} commands for trigger: ${trigger}`);
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'command_dispatch',
          status: 'success',
          data: { trigger, commands: commands.length }
        });
        CommandExecutor.execute(commands, context);
      } else {
        console.log(`[CommandExecutor] WASM generated 0 commands for trigger: ${trigger}`);
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'command_dispatch',
          status: 'success',
          data: { trigger, commands: 0 }
        });
      }
      return;
    }

    // TS 模式 (原有逻辑)

    // 1. 查找匹配的 Packs
    const packs = getPacksByTrigger(trigger);
    for (const pack of packs) {
      const cmd: PreloadCommand = {
        type: 'LOAD_PACK',
        packId: pack.packId,
        ...createMeta(pack.priority, true, trigger, 'Triggered by event')
      };
      CommandExecutor.execute([cmd], context);
    }

    // 2. 查找匹配的 NCs
    const ncs = getNCsByTrigger(trigger);
    for (const nc of ncs) {
      const cmd: PreloadCommand = {
        type: 'LOAD_NC',
        ncId: nc.ncId,
        ...createMeta(1, true, trigger, 'Triggered by event') // NC 优先级暂定 1
      };
      CommandExecutor.execute([cmd], context);
    }
  }

  // 最小执行入口：按优先级已排序的指令逐条消费，维护状态并打印日志
  static execute(commands: PreloadCommand[], ctx?: RuntimeContext): void {
    // [Day 5] WASM 迁移准备：验证指令序列化
    // @ts-ignore
    if (import.meta.env && import.meta.env.DEV) {
      // SerializationValidator.validate(commands, 'PreloadCommands');
    }

    for (const c of commands) {
      switch (c.type) {
        case 'LOAD_PACK': {
          packStates.set(c.packId, 'scheduled');
          console.log(`[LOAD_PACK] pack=${c.packId} priority=${c.priority} cancelable=${c.cancelable}`);
          // 异步触发资源预取
          void CommandExecutor.loadResourcesForPack(c.packId, ctx).catch(err => {
            console.warn(`[LOAD_PACK] 资源预取失败 pack=${c.packId}`, err);
          });
          break;
        }
        case 'UNLOAD_PACK': {
          packStates.set(c.packId, 'unloaded');
          console.log(`[UNLOAD_PACK] pack=${c.packId}`);
          CommandExecutor.cleanupChatCorporaForOwner(c.packId);
          CacheManager.getInstance().releasePack(c.packId);
          break;
        }
        case 'CANCEL_PACK': {
          const prev = packStates.get(c.packId);
          if (prev === 'scheduled' || prev === 'running') {
            packStates.set(c.packId, 'canceled');
            console.log(`[CANCEL_PACK] pack=${c.packId} reason=${c.reason ?? ''}`);
          }
          break;
        }
        case 'LOAD_NC': {
          ncStates.set(c.ncId, 'scheduled');
          console.log(`[LOAD_NC] nc=${c.ncId} priority=${c.priority} cancelable=${c.cancelable}`);
          break;
        }
        case 'UNLOAD_NC': {
          ncStates.set(c.ncId, 'unloaded');
          console.log(`[UNLOAD_NC] nc=${c.ncId}`);
          break;
        }
        case 'CANCEL_NC': {
          const prev = ncStates.get(c.ncId);
          if (prev === 'scheduled' || prev === 'running') {
            ncStates.set(c.ncId, 'canceled');
            console.log(`[CANCEL_NC] nc=${c.ncId} reason=${c.reason ?? ''}`);
          }
          break;
        }
        case 'VCH_BRANCH_SWITCH' as any: {
          const payload = c as any;
          import('@/U9_domain/DC/BranchDispatchResponder').then(m => {
            m.BranchDispatchResponder.handleBranchSwitch({
              newScriptId: payload.newScriptId,
              packId: payload.packId,
              timelineReset: payload.timelineReset,
              sessionId: payload.sessionId
            });
          });
          break;
        }
        default:
          console.warn(`[UNKNOWN_COMMAND] type=${(c as any).type}`);
          void TelemetryReporter.report({
            type: 'LOG',
            name: 'command_execute_unknown',
            status: 'warning',
            data: { type: (c as any).type }
          });
      }
    }
  }

  // [核心] 为指定 Pack 执行资源预取 (通用化实现)
  private static async loadResourcesForPack(packId: string, ctx?: RuntimeContext): Promise<void> {
    // 确保配置已加载
    await AssetResolver.loadConfig();

    const def = getPackById(packId);

    // 1. Pack 级别特殊逻辑 (保留原有 Pack 3/6 的特殊处理作为示例)
    await CommandExecutor.handlePackLevelLogic(packId, ctx);

    if (!def || !def.entries || def.entries.length === 0) return;

    // 2. 遍历条目，通用处理
    for (const entry of def.entries) {
      // 2.1 解析资源路径
      const resource = AssetResolver.resolve(entry.page, entry.component);
      if (!resource) continue; // 无需加载或本地内置

      // 2.2 区分 API 动态资源与静态资源
      if (AssetResolver.isDynamicApiResource(resource)) {
        await CommandExecutor.handleDynamicResource(entry.component, entry.loadStrategy);
      } else {
        await CommandExecutor.handleStaticResource(resource, entry.loadStrategy, entry.cacheStrategy, packId);
      }
    }

    // 3. Pack 完成后事件派发 (模拟)
    // 简单起见，这里假设只要触发了加载就算完成，实际应等待 Promise.all
    try {
      const context = ctx ?? getDefaultContext();
      const eventName = `${packId} 完成后`; // 支持中文触发器
      // 只有在 Registry 里注册了该触发器的 Pack 才会生效
      // 这里为了防止无限循环或无效派发，可以加个判断，或者依赖 Registry 的空返回
      dispatchEvent(eventName, context);
      // 同时也派发英文别名
      dispatchEvent(`Pack_${packId.replace('Pack_', '')}_Done`, context);
    } catch (e) {
      // 忽略派发错误
    }
  }

  // 处理 Pack 级别的特殊逻辑 (如 Pack 3 的章节 JSON)
  private static async handlePackLevelLogic(packId: string, ctx?: RuntimeContext): Promise<void> {
    if (packId === 'Pack_3') {
      try {
        const config = await StoryApi.fetchStoryConfig();
        console.log(`[Preload][OK] Pack 3 章节JSON预取完成`);
        // 预取底图
        await CommandExecutor.prefetchImage('/static/images/P_2/P_2_E_1.png');
      } catch (e) {
        console.warn('[Preload] Pack 3 特殊逻辑失败', e);
      }
    }
    if (packId === 'Pack_6') {
      // 聊天室背景
      await CommandExecutor.prefetchImage('/static/images/P_6/P_6_E_45.png');
      try {
        const roleIds = CommandExecutor.resolveChatWarmupRoleIds(packId, ctx);
        console.log(`[Preload] Chat warmup start pack=${packId} roleIds=${JSON.stringify(roleIds)}`);
        await CommandExecutor.warmupEncryptedChatCorpora(packId, roleIds);
        console.log(`[Preload][OK] Chat warmup done pack=${packId}`);
      } catch { }
    }
  }

  private static resolveChatWarmupRoleIds(packId: string, ctx?: RuntimeContext): string[] {
    const current = String(ctx?.selectedRoleId ?? '').trim() || CommandExecutor.getCurrentSelectedRoleId();
    const packKey = `AIDOLL_${packId}_CHAT_WARMUP_ROLE_IDS`;
    const raw =
      CommandExecutor.safeReadLocalStorage(packKey) ||
      CommandExecutor.safeReadLocalStorage('AIDOLL_CHAT_WARMUP_ROLE_IDS');

    const tokens: string[] = [];
    if (raw) {
      const s = raw.trim();
      if (s.startsWith('[')) {
        try {
          const arr = JSON.parse(s);
          if (Array.isArray(arr)) tokens.push(...arr.map((x) => String(x ?? '')));
        } catch { }
      } else {
        tokens.push(...s.split(','));
      }
    } else {
      tokens.push('AUTO');
    }

    const out: string[] = [];
    for (const t of tokens) {
      const v = String(t || '').trim();
      if (!v) continue;
      if (v.toUpperCase() === 'AUTO') {
        if (current) out.push(current);
        continue;
      }
      out.push(v);
    }

    const uniq = Array.from(new Set(out));
    return uniq.length ? uniq : ['R02'];
  }

  private static getCurrentSelectedRoleId(): string {
    try {
      const g = (globalThis as any).__AIDOLL_SELECTED_ROLE_ID__;
      const s1 = String(g ?? '').trim();
      if (s1) return s1;
    } catch { }

    const s2 = CommandExecutor.safeReadLocalStorage('AIDOLL_CHAT_LAST_ROLE_ID');
    if (s2) return s2;

    try {
      const pages = (globalThis as any)?.getCurrentPages?.();
      const last = Array.isArray(pages) ? pages[pages.length - 1] : null;
      const opt = (last as any)?.options ?? (last as any)?.$page?.options ?? null;
      const cid = String(opt?.characterId ?? opt?.charId ?? '').trim();
      if (cid) return cid;
    } catch { }

    try {
      const u = typeof location !== 'undefined' ? new URL(location.href) : null;
      const cid = String(u?.searchParams?.get('characterId') ?? '').trim();
      if (cid) return cid;
    } catch { }

    return '';
  }

  private static safeReadLocalStorage(key: string): string {
    try {
      const v = globalThis?.localStorage?.getItem(key);
      return String(v ?? '').trim();
    } catch {
      return '';
    }
  }

  private static async warmupEncryptedChatCorpora(ownerPackId: string, roleIds: string[]): Promise<void> {
    const keyBytes = CommandExecutor.getPackKeyBytes();
    if (!keyBytes) {
      console.log('[Preload] Chat warmup skipped: missing AIDOLL_PACK_KEY_B64');
      return;
    }

    const targets = Array.isArray(roleIds) ? roleIds.map((x) => String(x || '').trim()).filter(Boolean) : [];
    if (!targets.length) {
      console.log('[Preload] Chat warmup skipped: empty roleIds');
      return;
    }

    const overrides: Record<string, any> = (globalThis as any).__AIDOLL_CHAT_CORPUS__ ?? {};
    (globalThis as any).__AIDOLL_CHAT_CORPUS__ = overrides;

    const ownedKeys: string[] = (globalThis as any).__AIDOLL_CHAT_CORPUS_KEYS__?.[ownerPackId] ?? [];
    const ownedMap: Record<string, string[]> = (globalThis as any).__AIDOLL_CHAT_CORPUS_KEYS__ ?? {};
    ownedMap[ownerPackId] = ownedKeys;
    (globalThis as any).__AIDOLL_CHAT_CORPUS_KEYS__ = ownedMap;

    let okCount = 0;
    for (const roleId of targets) {
      for (const n of ['01', '02', '03', '04', '05'] as const) {
        const plainKey = `../../U8_config/Chat/${roleId}/${roleId}_Chat${n}.json`;
        if (overrides[plainKey]) continue;

        const encUrl = `/static/chat_packs/${roleId}/${roleId}_Chat${n}.json.enc`;
        const decrypted = await CommandExecutor.tryFetchAndDecryptJson(encUrl, keyBytes);
        if (decrypted) {
          overrides[plainKey] = decrypted;
          ownedKeys.push(plainKey);
          CacheManager.getInstance().register(
            plainKey,
            CacheStrategy.CS_03_SCENE_AUTO,
            decrypted,
            ownerPackId
          );
          okCount += 1;
        }
      }
    }
    console.log(`[Preload] Chat warmup decrypted=${okCount}`);
  }

  private static cleanupChatCorporaForOwner(ownerPackId: string): void {
    try {
      const overrides: Record<string, any> = (globalThis as any).__AIDOLL_CHAT_CORPUS__ ?? {};
      const ownedMap: Record<string, string[]> = (globalThis as any).__AIDOLL_CHAT_CORPUS_KEYS__ ?? {};
      const keys = ownedMap?.[ownerPackId];
      if (Array.isArray(keys) && keys.length) {
        const before = keys.length;
        for (const k of keys) delete overrides[k];
        ownedMap[ownerPackId] = [];
        console.log(`[Preload] Chat warmup cleanup owner=${ownerPackId} deleted=${before}`);
      }
      (globalThis as any).__AIDOLL_CHAT_CORPUS__ = overrides;
      (globalThis as any).__AIDOLL_CHAT_CORPUS_KEYS__ = ownedMap;
    } catch { }
  }

  private static getPackKeyBytes(): Uint8Array | null {
    try {
      const b64 = globalThis?.localStorage?.getItem('AIDOLL_PACK_KEY_B64') ?? '';
      const s = String(b64 || '').trim();
      if (!s) return null;
      const bytes = CommandExecutor.base64ToBytes(s);
      if (!bytes || bytes.length < 16) return null;
      return bytes;
    } catch {
      return null;
    }
  }

  private static base64ToBytes(b64: string): Uint8Array {
    const s = String(b64 || '').trim();
    if (!s) return new Uint8Array();

    // @ts-ignore
    if (typeof Buffer !== 'undefined') {
      // @ts-ignore
      return new Uint8Array(Buffer.from(s, 'base64'));
    }

    const bin = globalThis.atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  private static async tryFetchAndDecryptJson(url: string, keyBytes: Uint8Array): Promise<any | null> {
    try {
      if (!url) return null;
      if (!globalThis?.crypto?.subtle) return null;

      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) return null;
      const wrapped = await res.json().catch(() => null);
      if (!wrapped || typeof wrapped !== 'object') return null;

      const ivB64 = String((wrapped as any).iv ?? '');
      const dataB64 = String((wrapped as any).data ?? '');
      if (!ivB64 || !dataB64) return null;

      const iv = CommandExecutor.base64ToBytes(ivB64);
      const data = CommandExecutor.base64ToBytes(dataB64);
      if (!iv.length || !data.length) return null;

      const key = await globalThis.crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
      const plainBuf = await globalThis.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
      const text = new TextDecoder().decode(new Uint8Array(plainBuf));
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  // 处理动态 API 资源 (保留原有的特殊业务逻辑)
  private static async handleDynamicResource(componentId: string, strategy: LoadStrategy): Promise<void> {
    // 仅处理关键策略，避免 API 滥用
    if (strategy !== LoadStrategy.LS_01_CRITICAL) return;

    if (componentId === 'P_1_C_9') { // 用户头像
      try {
        const profile = await callFetchUserData();
        const url = CommandExecutor.resolveImagePath(profile.avatarUrl || '');
        if (url) await CommandExecutor.prefetchImage(url);
      } catch (e) { console.warn('[Preload] Avatar API 失败', e); }
    }
    else if (componentId === 'P_1_C_25') { // 轮播图
      const { backgroundImage, carouselItems } = CommandExecutor.getCarouselAssets();
      if (backgroundImage) await CommandExecutor.prefetchImage(backgroundImage);
      if (carouselItems[0]?.imageSrc) await CommandExecutor.prefetchImage(carouselItems[0].imageSrc);
    }
  }

  // 处理静态资源 (通用逻辑)
  private static async handleStaticResource(url: string, strategy: LoadStrategy, cacheStrategy: CacheStrategy = CacheStrategy.CS_01_GLOBAL, ownerId?: string): Promise<void> {
    switch (strategy) {
      case LoadStrategy.LS_01_CRITICAL:
      case LoadStrategy.LS_02_BLOCKING:
        // 关键/阻塞资源：立即加载并等待
        const res = await CommandExecutor.prefetchImage(url);
        CacheManager.getInstance().register(url, cacheStrategy, res, ownerId);
        break;

      case LoadStrategy.LS_03_PREDICTIVE:
      case LoadStrategy.LS_06_IDLE:
      case LoadStrategy.LS_07_SEQUENCE:
        // 预测/空闲/序列资源：后台加载
        CommandExecutor.scheduleIdleLoad(url, cacheStrategy, ownerId);
        break;

      case LoadStrategy.LS_04_VIEWPORT:
        // 视口懒加载：跳过预加载，由 UI 组件 (IntersectionObserver) 触发
        console.log(`[Preload] Deferring to Viewport: ${url}`);
        break;

      case LoadStrategy.LS_05_INTERACTION:
        // 交互懒加载：跳过预加载，由 UI 交互事件触发
        console.log(`[Preload] Deferring to Interaction: ${url}`);
        break;

      case LoadStrategy.LS_08_STREAMING:
        // 流式加载：跳过预加载，由播放器组件处理
        console.log(`[Preload] Deferring to Streaming: ${url}`);
        break;

      case LoadStrategy.LS_00_LOCAL:
      default:
        // 本地资源或未知策略：不做处理
        break;
    }
  }

  // [工具] 空闲加载调度
  private static scheduleIdleLoad(url: string, cacheStrategy: CacheStrategy, ownerId?: string) {
    const task = () => {
      CommandExecutor.prefetchImage(url).then(res => {
        CacheManager.getInstance().register(url, cacheStrategy, res, ownerId);
      }).catch(() => { });
    };
    // @ts-ignore
    if (typeof requestIdleCallback === 'function') {
      // @ts-ignore
      requestIdleCallback(task);
    } else {
      setTimeout(task, 1000);
    }
  }

  // [工具] 路径解析 (保留旧逻辑兼容)
  private static resolveImagePath(imageName: string): string {
    if (!imageName || typeof imageName !== 'string') return '';
    if (imageName.startsWith('http') || imageName.startsWith('/')) return imageName;
    return `/static/images/P_1/${imageName}`; // 默认回退
  }

  // [工具] 轮播图资源 (保留旧逻辑)
  private static getCarouselAssets() {
    return {
      backgroundImage: '/static/images/P_1/P_1_E_24.png',
      carouselItems: [{ imageSrc: '/static/images/P_1/P_1_E_24.png' }]
    };
  }

  // [工具] 图片预取
  private static async prefetchImage(url: string): Promise<void> {
    if (!url) return;
    try {
      if (typeof Image !== 'undefined') {
        await new Promise<void>((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            console.log(`[Preload][OK] Image cached -> ${url}`);
            resolve();
          };
          img.onerror = () => {
            // 失败不 reject，避免中断流程，仅警告
            console.warn(`[Preload][WARN] Image load failed -> ${url}`);
            resolve();
          };
          img.src = url;
        });
      } else {
        // 非浏览器环境
        await fetch(url, { cache: 'no-cache' }).then(res => res.blob());
        console.log(`[Preload][OK] Image fetched -> ${url}`);
      }
    } catch (e) {
      console.warn(`[Preload][ERROR] prefetch failed -> ${url}`);
    }
  }

  static reset(): void {
    packStates.clear();
    ncStates.clear();
  }
}
