// 运行时上下文（用于 CommandBuilder 做排序/降级/取消判断）
export type DeviceTier = 'low' | 'mid' | 'high'; // 设备档位：低/中/高端
export type NetworkType = 'offline' | '2g' | '3g' | '4g' | 'wifi'; // 网络类型

export interface RuntimeContext {
  deviceTier: DeviceTier; // 设备性能档位（影响 LRU 容量、并发）
  network: NetworkType; // 当前网络（影响带宽预算与降级）
  isForeground: boolean; // 应用/页面是否前台（后台时降低非关键任务）
  bandwidthBudgetKBps: number; // 可用带宽预算（控制预测/空闲加载并发）
  selectedRoleId?: string; // 当前选中角色ID（用于聊天语料预热等）
}
