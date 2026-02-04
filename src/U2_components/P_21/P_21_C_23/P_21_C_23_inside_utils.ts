import type { Level } from './P_21_C_23_inside_State'
import { LEVEL_THRESHOLDS_DEFAULT } from './P_21_C_23_inside_State'

export const LEVEL_THRESHOLDS = LEVEL_THRESHOLDS_DEFAULT

export function clampPercent(v: number): number {
  if (Number.isNaN(v)) return 0
  if (v < 0) return 0
  if (v > 100) return 100
  return Math.round(v * 100) / 100
}

export function levelOf(v: number, thresholds = LEVEL_THRESHOLDS): Level {
  if (v >= thresholds.SSR) return 'SSR'
  if (v >= thresholds.SR)  return 'SR'
  if (v >= thresholds.Rare) return 'Rare'
  if (v >= thresholds.Premium) return 'Premium'
  return 'Normal'
}
