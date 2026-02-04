// U9_domain/D3_game_types.ts
/**
 * Defines all core data structures, interfaces, and types for the ClickReveal game (D3 Domain).
 */

// --- 1. Resource Types ---
export interface Beat {
  time_ms: number;
  type: 'normal' | 'strong' | 'weak';
}

export interface Beatmap {
  audioPath: string;
  bpm: number;
  length_ms: number;
  offset_ms: number;
  hits: Beat[];
}

export interface StageItem {
  imagePath: string;
  videoPath: string;
}

// --- 2. Mask Minigame Types ---
export interface Spot {
  id: string;
  cx: number; cy: number; r: number;
  dx: number; dy: number;
  feather_px: number;
}

export interface Cross {
  id: string;
  cx: number; cy: number; width: number;
  dx: number; dy: number;
  feather_px: number;
  angles: [number, number];
}

export interface Stripe {
  id: string;
  center: number; thickness: number;
  ori: 'vertical' | 'horizontal';
  dx: number; dy: number;
  feather_px: number;
}

export type MaskStyle = 'spotlight' | 'crosshatch' | 'stripes';
export interface MaskState {
  style: MaskStyle;
  spots: Spot[];
  crosses: Cross[];
  activeCrossIndices: number[];
  stripes: Stripe[];
  activeStripeIndices: number[];
  clicksSinceLastAdvance: number;
  clearedCount: number;
}

// --- 3. Rhythm & Performance Types ---
export type JudgementResult = 'Perfect' | 'Good' | 'Miss' | null;

export interface PlayerPerformance {
  score: number;
  combo: number;
  maxCombo: number;
  lastJudgement: JudgementResult;
  judgementCounts: {
    Perfect: number;
    Good: number;
    Miss: number;
  };
}

// --- 4. Visual Effects (VFX) Types ---
export interface VFXState {
    breathScale: number;
    vibrationOffsetX: number;
    vibrationOffsetY: number;
}

// --- 5. Core State Machine Types ---
export type GamePhase =
  | 'LOADING'
  | 'IMAGE_STAGE'
  | 'TRANSITION_TO_VIDEO'
  | 'VIDEO_STAGE'
  | 'TRANSITION_TO_NEXT'
  | 'COMPLETED';

export interface GameState {
  phase: GamePhase;
  resources: {
    beatmap: Beatmap | null;
    sequence: StageItem[];
  };
  playback: {
    stageIndex: number;
    itemIndex: number;
    musicCurrentTime_ms: number;
  };
  mask: MaskState | null;
  performance: PlayerPerformance;
  vfx: VFXState;
}

// --- 6. Event Payload Types ---
export interface SequenceStartedPayload {
  beatmap: Beatmap;
  sequence: StageItem[];
}

export interface BeatJudgedPayload {
  inputTime_ms: number;
}

// --- 7. UI State Types ---
export interface HUDState {
    currentTime_ms: number;
    upcomingBeats: Beat[];
}

export interface PerformanceUIState {
    score: number;
    combo: number;
    lastJudgement: JudgementResult;
}

export interface ViewState {
    phase: GamePhase;
    imagePath?: string;
    videoPath?: string;
    maskState?: MaskState;
}