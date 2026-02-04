// 轻量注册中心：保存 Pack 与 NC 的定义，并提供按触发器检索
// 说明：实际项目中可由构建脚本从《预加载表单.txt》生成，这里先给最小内存实现

import type { PackDefinition } from '../model/PackDefinition';
import type { NCDefinition } from '../model/NCDefinition';

const packs: Map<string, PackDefinition> = new Map(); // packId -> 定义
const packsByTrigger: Map<string, string[]> = new Map(); // trigger -> packId[]

const ncs: Map<string, NCDefinition> = new Map(); // ncId -> 定义
const ncsByTrigger: Map<string, string[]> = new Map(); // trigger -> ncId[]

export function registerPack(def: PackDefinition): void {
  packs.set(def.packId, def);
  const list = packsByTrigger.get(def.trigger) || [];
  list.push(def.packId);
  packsByTrigger.set(def.trigger, list);
}

export function registerNC(def: NCDefinition): void {
  ncs.set(def.ncId, def);
  const list = ncsByTrigger.get(def.trigger) || [];
  list.push(def.ncId);
  ncsByTrigger.set(def.trigger, list);
}

export function getPacksByTrigger(trigger: string): PackDefinition[] {
  const ids = packsByTrigger.get(trigger) || [];
  return ids.map((id) => packs.get(id)!).filter(Boolean);
}

export function getNCsByTrigger(trigger: string): NCDefinition[] {
  const ids = ncsByTrigger.get(trigger) || [];
  return ids.map((id) => ncs.get(id)!).filter(Boolean);
}

// 通过 ID 获取 Pack 定义（供真实 Loader 查询条目）
export function getPackById(id: string): PackDefinition | undefined {
  return packs.get(id);
}

// 通过 ID 获取 NC 定义（预留接口）
export function getNCById(id: string): NCDefinition | undefined {
  return ncs.get(id);
}

// 获取所有已注册的 Pack 定义
export function getAllPacks(): PackDefinition[] {
  return Array.from(packs.values());
}

// 示例：可按需在启动阶段注册（真实项目里建议由生成脚本产出）
export function clearRegistry(): void {
  packs.clear();
  packsByTrigger.clear();
  ncs.clear();
  ncsByTrigger.clear();
}