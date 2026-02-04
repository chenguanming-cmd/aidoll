export type Level = 'Normal' | 'Premium' | 'Rare' | 'SR' | 'SSR'

/** 等级阈值（下限，单位 %）。可按需调整。*/
export const LEVEL_THRESHOLDS_DEFAULT: Record<Level, number> = {
  Normal: 0,
  Premium: 30,
  Rare: 50,
  SR: 70,
  SSR: 90
}

export interface ProgressState {
  value: number  // 0-100
  level: Level
}
