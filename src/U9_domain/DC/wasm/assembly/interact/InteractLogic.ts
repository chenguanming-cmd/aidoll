const CD_MS: i32 = 1200;

let lastRewardMs: i32 = -2147483647;
let affection: i32 = 0;
let fsmState: i32 = 0;

export enum InteractState {
  IDLE = 0,
  SYNCING = 1,
}

export class TouchReact {
  ok: bool;
  motion: i32;
  voice: i32;
  aff: i32;

  constructor(ok: bool, motion: i32, voice: i32, aff: i32) {
    this.ok = ok;
    this.motion = motion;
    this.voice = voice;
    this.aff = aff;
  }
}

function computeVoice(part: u8, nowMs: i32): i32 {
  const v = (nowMs + (<i32>part) * 97) % 3;
  return v < 0 ? v + 3 : v;
}

function computeMotion(part: u8): i32 {
  return <i32>part;
}

export function handleTouch(part: u8, nowMs: i32): TouchReact {
  if (lastRewardMs >= 0 && nowMs - lastRewardMs < CD_MS) {
    fsmState = InteractState.IDLE;
    return new TouchReact(false, 0, 0, affection);
  }

  fsmState = InteractState.SYNCING;
  lastRewardMs = nowMs;
  affection += 1;
  const motion = computeMotion(part);
  const voice = computeVoice(part, nowMs);
  fsmState = InteractState.IDLE;
  return new TouchReact(true, motion, voice, affection);
}

export function getAffection(): i32 {
  return affection;
}

export function setAffection(val: i32): void {
  affection = val;
}

export function getFSMState(): i32 {
  return fsmState;
}
