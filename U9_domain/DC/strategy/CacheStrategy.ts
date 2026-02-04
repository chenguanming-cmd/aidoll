export enum CacheStrategy {
  /**
   * CS_01: 全局常驻策略 (Global Resident)
   * 核心高频资源（如通用按钮、货币图标、Loading图），App启动即加载，永久驻留内存，不随页面销毁。
   */
  CS_01_GLOBAL = 'CS_01',

  /**
   * CS_02: 场景手动策略 (Scene Manual)
   * 页面/场景专属资源（如背景图、特定UI），进入场景加载，离开场景时由代码显式销毁。
   */
  CS_02_SCENE_MANUAL = 'CS_02',

  /**
   * CS_03: 场景自动策略 (Scene Auto)
   * 类似 CS_02，但由框架自动管理引用计数，引用归零时自动销毁。
   */
  CS_03_SCENE_AUTO = 'CS_03',

  /**
   * CS_04: LRU 缓存策略 (LRU Cache)
   * 用于非核心但可能复用的资源（如通用弹窗背景），基于内存阈值或数量限制进行淘汰。
   */
  CS_04_LRU = 'CS_04',

  /**
   * CS_05: 时间过期策略 (Time-based Expiry)
   * 用于时效性资源（如活动Banner），加载后设定有效期，超时自动释放。
   */
  CS_05_TIME = 'CS_05',

  /**
   * CS_06: 弱引用策略 (Weak Reference)
   * 利用 JS WeakRef，内存紧张时允许 GC 自动回收。适用于非关键装饰性资源。
   */
  CS_06_WEAK = 'CS_06'
}