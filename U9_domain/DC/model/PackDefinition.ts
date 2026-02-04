import { LoadStrategy } from '../strategy/LoadStrategy';
import { CacheStrategy } from '../strategy/CacheStrategy';

// 触发器细节：用于更精确地声明触发来源（视口/交互/进度阈值）
export type TriggerDetail =
  | { type: 'viewport'; value?: number } // 进入视口触发，可选预取距离（px/比例）
  | { type: 'interaction'; value?: string } // 交互类型（click/hover/longpress）
  | { type: 'progress'; value?: number }; // 进度阈值（如章节>90%）

// 释放逻辑ID：用于与规格表中的释放备注对齐（如“章节结束释放”）
export type ReleaseLogicId =
  | 'SCENE_EXIT'
  | 'CHAPTER_END'
  | 'IMMEDIATE'
  | 'REF_ZERO'
  | 'LRU_EVICT'
  | 'PROCESS_END'
  | string;

export interface PackEntry {
  page: string; // 页面编码，如 P_1
  component: string; // 组件编码，如 P_1_C_25
  loadStrategy: LoadStrategy; // 加载策略（LS_x）
  cacheStrategy: CacheStrategy; // 缓存策略（CS_x）
  triggerDetail?: TriggerDetail; // 触发器细节（可选）
  releaseLogicId?: ReleaseLogicId; // 释放逻辑标识（可选）
  notes?: string; // 备注（规格表中的补充说明）
}

export interface PackDefinition {
  packId: string; // Pack_1, Pack_2...
  priority: number; // 0级最高（将由 CommandBuilder 统一换算）
  trigger: string; // 触发器字符串（如 App.onLaunch / P_1.onShow）
  entries: PackEntry[]; // 组件条目集合
  notes?: string; // 备注
}