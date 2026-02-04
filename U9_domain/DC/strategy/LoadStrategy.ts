// 加载策略枚举（与《预加载表单.txt》的 LS_00~LS_08 一一对应）
// 作用：统一工程内对资源加载方式的语义表达，便于 CommandBuilder 做排序与降级
export enum LoadStrategy {
  LS_00_LOCAL = 'LS_00_LOCAL', // 本地内置：随安装包/主包下发，零网络依赖，首屏骨架/通用UI
  LS_01_CRITICAL = 'LS_01_CRITICAL', // 关键预加载：首屏必须资源，立即请求，优先级最高
  LS_02_BLOCKING = 'LS_02_BLOCKING', // 阻塞式预加载：100%加载解码后才可交互，需进度反馈
  LS_03_PREDICTIVE = 'LS_03_PREDICTIVE', // 预测预取：基于行为/进度提前获取高概率下一步资源
  LS_04_VIEWPORT = 'LS_04_VIEWPORT', // 视口懒加载：仅当滚动进入可视区域时加载（长列表）
  LS_05_INTERACTION = 'LS_05_INTERACTION', // 交互懒加载：仅在点击/悬停/长按等交互意图时加载
  LS_06_IDLE = 'LS_06_IDLE', // 空闲加载：主线程/网络空闲时后台静默加载，优先级最低
  LS_07_SEQUENCE = 'LS_07_SEQUENCE', // 分步序列加载：线性章节分包，当前包使用时静默预载下一包
  LS_08_STREAMING = 'LS_08_STREAMING', // 流式加载：音视频边下边播，缓冲足够即可播放
}

// 工具函数：判断是否为“强阻塞类”策略（用于排序与带宽抢占保护）
export function isBlockingStrategy(strategy: LoadStrategy): boolean {
  return strategy === LoadStrategy.LS_02_BLOCKING;
}

// 工具函数：判断是否为“预测/懒加载类”（用于可取消与降级）
export function isCancelableStrategy(strategy: LoadStrategy): boolean {
  return (
    strategy === LoadStrategy.LS_03_PREDICTIVE ||
    strategy === LoadStrategy.LS_04_VIEWPORT ||
    strategy === LoadStrategy.LS_05_INTERACTION ||
    strategy === LoadStrategy.LS_06_IDLE ||
    strategy === LoadStrategy.LS_07_SEQUENCE ||
    strategy === LoadStrategy.LS_08_STREAMING
  );
}