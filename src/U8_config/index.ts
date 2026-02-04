// U8_config/index.ts
/**
 * Project-wide configuration, translated from the original config.py.
 * This file now exports a single 'config' object to match import statements.
 */

export const config = {
  // --- Mask & Gameplay Rhythm ---
  MASK_STYLE_POOL: ["spotlight", "crosshatch", "stripes"],
  CLICKS_PER_SPOT: 3,
  CLICKS_PER_CROSS: 3,
  SPOTS_TO_REVEAL: 5,
  CROSSES_TO_REVEAL: 5,

  // --- HUD & Timing ---
  HUD_WINDOW_MS: 6000, // How many ms into the future to show notes
  HIT_JUDGE_PERFECT_MS: 45,
  HIT_JUDGE_GOOD_MS: 90,
  HIT_JUDGE_MISS_MS: 150,

  // --- VFX & Transitions ---
  FLASH_TIMES: 2,
  FLASH_MS: 60,
  BLUR_RADIUS: 8,
  BLUR_SHOW_MS: 500,
};

export { P21Config } from './P_21';