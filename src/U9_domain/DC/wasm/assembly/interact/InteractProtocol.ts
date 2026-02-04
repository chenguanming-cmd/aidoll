export const INPUT_BUFFER_SIZE: i32 = 16;
export const OUTPUT_BUFFER_SIZE: i32 = 32;

export const INPUT_OFFSET_PART: i32 = 0;
export const INPUT_OFFSET_NOW_MS: i32 = 4;

export const OUTPUT_OFFSET_OK: i32 = 0;
export const OUTPUT_OFFSET_MOTION: i32 = 4;
export const OUTPUT_OFFSET_VOICE: i32 = 8;
export const OUTPUT_OFFSET_AFF: i32 = 12;

const inputBuffer = memory.data(INPUT_BUFFER_SIZE);
const outputBuffer = memory.data(OUTPUT_BUFFER_SIZE);

export function getInputBufferPtr(): usize {
  return inputBuffer;
}

export function getOutputBufferPtr(): usize {
  return outputBuffer;
}

export class TouchInput {
  part: u8;
  nowMs: i32;

  constructor(part: u8, nowMs: i32) {
    this.part = part;
    this.nowMs = nowMs;
  }
}

export function readTouchFromInput(): TouchInput {
  const part = load<u8>(inputBuffer + INPUT_OFFSET_PART);
  const nowMs = load<i32>(inputBuffer + INPUT_OFFSET_NOW_MS);
  return new TouchInput(part, nowMs);
}

export function writeReactToOutput(ok: bool, motion: i32, voice: i32, aff: i32): void {
  store<u8>(outputBuffer + OUTPUT_OFFSET_OK, ok ? 1 : 0);
  store<i32>(outputBuffer + OUTPUT_OFFSET_MOTION, motion);
  store<i32>(outputBuffer + OUTPUT_OFFSET_VOICE, voice);
  store<i32>(outputBuffer + OUTPUT_OFFSET_AFF, aff);
}

export function clearBuffers(): void {
  memory.fill(inputBuffer, 0, INPUT_BUFFER_SIZE);
  memory.fill(outputBuffer, 0, OUTPUT_BUFFER_SIZE);
}

