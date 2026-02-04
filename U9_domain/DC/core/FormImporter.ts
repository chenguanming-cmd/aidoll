// 表单导入器（Day 1）：把《预加载表单.txt》的自然语言内容解析为 Pack/NC 的模型
// 目标：1:1 将规格转为程序可识别的数据结构，并注册到 Registry

import { LoadStrategy } from '../strategy/LoadStrategy';
import { CacheStrategy } from '../strategy/CacheStrategy';
import type { PackDefinition, PackEntry, ReleaseLogicId } from '../model/PackDefinition';
import type { NCDefinition } from '../model/NCDefinition';
import { registerPack, registerNC } from './Registry';

// 将 LS_XX 文本映射为枚举
function mapLS(ls: string): LoadStrategy | null {
  const code = ls.trim();
  switch (code) {
    case 'LS_00': return LoadStrategy.LS_00_LOCAL;
    case 'LS_01': return LoadStrategy.LS_01_CRITICAL;
    case 'LS_02': return LoadStrategy.LS_02_BLOCKING;
    case 'LS_03': return LoadStrategy.LS_03_PREDICTIVE;
    case 'LS_04': return LoadStrategy.LS_04_VIEWPORT;
    case 'LS_05': return LoadStrategy.LS_05_INTERACTION;
    case 'LS_06': return LoadStrategy.LS_06_IDLE;
    case 'LS_07': return LoadStrategy.LS_07_SEQUENCE;
    case 'LS_08': return LoadStrategy.LS_08_STREAMING;
    default: return null;
  }
}

// 将 CS_XX 文本映射为枚举
function mapCS(cs: string): CacheStrategy | null {
  const code = cs.trim();
  switch (code) {
    case 'CS_01': return CacheStrategy.CS_01_GLOBAL;
    case 'CS_02': return CacheStrategy.CS_02_SCENE;
    case 'CS_03': return CacheStrategy.CS_03_REF_COUNT;
    case 'CS_04': return CacheStrategy.CS_04_LRU;
    case 'CS_05': return CacheStrategy.CS_05_INSTANT;
    case 'CS_06': return CacheStrategy.CS_06_DISK_WEAK;
    default: return null;
  }
}

// 根据缓存策略推断释放逻辑ID（便于执行层对齐规格备注）
function inferReleaseLogicId(cs: CacheStrategy): ReleaseLogicId {
  switch (cs) {
    case CacheStrategy.CS_02_SCENE: return 'SCENE_EXIT';
    case CacheStrategy.CS_03_REF_COUNT: return 'REF_ZERO';
    case CacheStrategy.CS_04_LRU: return 'LRU_EVICT';
    case CacheStrategy.CS_05_INSTANT: return 'IMMEDIATE';
    case CacheStrategy.CS_01_GLOBAL: return 'PROCESS_END';
    default: return 'PROCESS_END';
  }
}

// 解析 Pack 区段（基于文本正则，适配“Pack x”到下一个 Pack/NC 的行）
function parsePacks(text: string): PackDefinition[] {
  const lines = text.split(/\r?\n/);
  const packs: PackDefinition[] = [];
  let current: PackDefinition | null = null;

  const packHeaderRe = /^\s*Pack\s+(\d+)\s*\(([^)]*)\)\s*(\d)\s*([^\t]*)/; // Pack 2 (首页预热) 1 P_0 加载完毕

  for (const raw of lines) {
    const line = raw.replace(/^\d+→/, '').trim(); // 去除行号标记
    // 新的 Pack 头
    const ph = line.match(packHeaderRe);
    if (ph) {
      const num = ph[1];
      const name = ph[2];
      const priority = Number(ph[3]);
      const trigger = ph[4] || `Pack_${num}_trigger`;
      current = {
        packId: `Pack_${num}`,
        priority: isFinite(priority) ? priority : 3,
        trigger,
        entries: [],
        notes: name,
      };
      packs.push(current);
      continue;
    }
    // 解析 Pack 下的条目：匹配 P_x 页面 + 组件 + LS/CS
    if (current) {
      const pageMatch = line.match(/\bP_\d+\b/);
      const compMatch = line.match(/\bP_\d+_C_\d+\b/);
      const lsMatch = line.match(/\bLS_\d{2}\b/);
      const csMatch = line.match(/\bCS_\d{2}\b/);
      if (pageMatch && compMatch && lsMatch && csMatch) {
        const ls = mapLS(lsMatch[0]);
        const cs = mapCS(csMatch[0]);
        if (!ls || !cs) continue;
        const entry: PackEntry = {
          page: pageMatch[0],
          component: compMatch[0],
          loadStrategy: ls,
          cacheStrategy: cs,
          // 基于 LS 做触发器细节的最小推断（用于视口/交互/进度触发）
          triggerDetail:
            ls === LoadStrategy.LS_04_VIEWPORT
              ? { type: 'viewport', value: 0 }
              : ls === LoadStrategy.LS_05_INTERACTION
                ? { type: 'interaction', value: 'click' }
                : undefined,
          releaseLogicId: inferReleaseLogicId(cs),
          notes: undefined,
        };
        current.entries.push(entry);
        continue;
      }
    }
  }
  return packs;
}

// 解析 NC 区段（LSCS2.核心模块加载和缓存策略表）
function parseNCs(text: string): NCDefinition[] {
  const lines = text.split(/\r?\n/);
  const ncs: NCDefinition[] = [];

  for (const raw of lines) {
    const line = raw.replace(/^\d+→/, '').trim();
    const idMatch = line.match(/\bNC_\d+(?:_\d+)?\b/);
    if (!idMatch) continue;
    const ncId = idMatch[0];
    const lsMatch = line.match(/\bLS_\d{2}\b/);
    const csMatch = line.match(/\bCS_\d{2}\b/);
    const rangeMatch = line.match(/A\d{3,4}\s*~\s*A\d{3,4}/);
    const triggerText = line.replace(ncId, '').split(/\s{2,}|\t/)[0] || 'unknown_trigger';
    if (lsMatch && csMatch) {
      const ls = mapLS(lsMatch[0]);
      const cs = mapCS(csMatch[0]);
      if (!ls || !cs) continue;
      const blocking = ls === LoadStrategy.LS_02_BLOCKING || /阻塞/.test(line);
      const prefetch = ls === LoadStrategy.LS_03_PREDICTIVE || /预测预取|静默预载/.test(line);
      ncs.push({
        ncId,
        trigger: triggerText,
        loadStrategy: ls,
        cacheStrategy: cs,
        range: rangeMatch ? rangeMatch[0] : '',
        blocking,
        prefetch,
        notes: undefined,
      });
    }
  }
  return ncs;
}

// 从纯文本导入并注册（最小骨架）
export function importFromTextAndRegister(text: string): { packs: number; ncs: number } {
  const packs = parsePacks(text);
  const ncs = parseNCs(text);
  // 触发器标准化：支持“或/OR/，”等分隔，给同一 Pack 注册多个触发别名
  function splitTriggers(t: string): string[] {
    const raw = (t || '').trim();
    if (!raw) return [];
    const replaced = raw
      .replace(/[“”"']/g, '"') // 统一引号
      .replace(/\s*或\s*/g, '|') // 中文“或”转为分隔符
      .replace(/\s*OR\s*/gi, '|') // 英文 OR
      .replace(/\s*，\s*/g, '|') // 中文逗号
      .replace(/\s*；\s*/g, '|'); // 中文分号
    const parts = replaced
      .split('|')
      .map(s => s.trim())
      .map(s => s.replace(/^"+|"+$/g, '')) // 去除首尾引号，兼容多行触发器首段带引号
      .filter(Boolean);
    // 特殊兼容与扩展：
    // 1) 点击 "P_x_C_y" → 同时加入 P_x_C_y 点击
    // 2) Pack N 完成后 → 注册多种别名，提升命中率
    const extras: string[] = [];
    for (const s of parts) {
      const m = s.match(/点击.*?(P_\d+_C_\d+)/);
      if (m) extras.push(`${m[1]} 点击`);
      const m2 = s.match(/^Pack\s*(\d+)\s*完成后$/);
      if (m2) {
        const n = m2[1];
        extras.push(`Pack ${n} 完成后`);
        extras.push(`Pack_${n} 完成后`);
        extras.push(`System_Pack${n}_Done`);
        extras.push(`Pack_${n}_Done`);
      }
    }
    return Array.from(new Set([...parts, ...extras]));
  }
  for (const p of packs) {
    const triggers = splitTriggers(p.trigger);
    if (triggers.length === 0) {
      registerPack(p);
    } else {
      for (const t of triggers) {
        registerPack({ ...p, trigger: t });
      }
    }
  }
  for (const n of ncs) registerNC(n);
  return { packs: packs.length, ncs: ncs.length };
}