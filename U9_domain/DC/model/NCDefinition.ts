import { LoadStrategy } from '../strategy/LoadStrategy';
import { CacheStrategy } from '../strategy/CacheStrategy';

export interface NCDefinition {
  ncId: string; // NC_02_01 等
  trigger: string; // 触发器（如 A08_optionB）
  loadStrategy: LoadStrategy; // 加载策略
  cacheStrategy: CacheStrategy; // 缓存策略
  range: string; // 数据范围（如 A0801~A0803）
  blocking?: boolean; // 是否阻塞（用于强优先级）
  prefetch?: boolean; // 是否属于预测预取
  notes?: string; // 备注
}