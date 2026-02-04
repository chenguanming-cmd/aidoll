// 预加载指令类型：Builder 输出，Runtime 执行
// 增强：统一携带优先级/可取消/来源/版本等信息，便于排序与灰度

export interface BaseCommandMeta {
  id: string; // 命令唯一ID（便于取消与追踪）
  priority: number; // 数值越大优先级越高（由Builder计算）
  cancelable: boolean; // 是否允许取消（预测/懒加载类通常可取消）
  reason?: string; // 生成原因（如 trigger/override_by_blocking）
  source: string; // 触发来源（事件名/页面编码）
  version: number; // 协议版本（便于兼容与回滚）
  timestamp: number; // 生成时间戳（ms）
}

export type PreloadCommand =
  | ({ type: 'LOAD_PACK'; packId: string } & BaseCommandMeta)
  | ({ type: 'UNLOAD_PACK'; packId: string } & BaseCommandMeta)
  | ({ type: 'LOAD_NC'; ncId: string } & BaseCommandMeta)
  | ({ type: 'UNLOAD_NC'; ncId: string } & BaseCommandMeta)
  | ({ type: 'CANCEL_PACK'; packId: string } & BaseCommandMeta)
  | ({ type: 'CANCEL_NC'; ncId: string } & BaseCommandMeta);

// 工具：创建基础元信息（最小骨架），由 Builder 统一调用
export function createMeta(
  priority: number,
  cancelable: boolean,
  source: string,
  reason?: string,
  version = 1
): BaseCommandMeta {
  return {
    id: `${Date.now()}_${Math.random().toString(16).slice(2)}`,
    priority,
    cancelable,
    source,
    reason,
    version,
    timestamp: Date.now(),
  };
}