export const INPUT_BUFFER_SIZE: i32 = 16;
export const INPUT_OFFSET_ACTION: i32 = 0;
export const INPUT_OFFSET_CHAR_PTR: i32 = 4;
export const INPUT_OFFSET_TEXT_PTR: i32 = 8;
export const INPUT_OFFSET_VAL: i32 = 12;

export enum ChatInputAction {
  SELECT_CHAR = 1,
  SEND = 2,
  STREAM_STEP = 3,
  SEND_WITH_REPLY = 4,
}

export const OUTPUT_BUFFER_SIZE: i32 = 32;
export const OUTPUT_OFFSET_OK: i32 = 0;
export const OUTPUT_OFFSET_DONE: i32 = 1;
export const OUTPUT_OFFSET_STATE: i32 = 4;
export const OUTPUT_OFFSET_CHUNK_PTR: i32 = 8;
export const OUTPUT_OFFSET_STREAM_POS: i32 = 12;
export const OUTPUT_OFFSET_TOTAL: i32 = 16;

const inputBuffer = memory.data(INPUT_BUFFER_SIZE);
const outputBuffer = memory.data(OUTPUT_BUFFER_SIZE);

export function getInputBufferPtr(): usize {
  return inputBuffer;
}

export function getOutputBufferPtr(): usize {
  return outputBuffer;
}

export class ChatSelectInput {
  charPtr: u32;
  constructor(charPtr: u32) {
    this.charPtr = charPtr;
  }
}

export class ChatSendInput {
  textPtr: u32;
  constructor(textPtr: u32) {
    this.textPtr = textPtr;
  }
}

export class ChatSendWithReplyInput {
  userTextPtr: u32;
  replyTextPtr: u32;
  constructor(userTextPtr: u32, replyTextPtr: u32) {
    this.userTextPtr = userTextPtr;
    this.replyTextPtr = replyTextPtr;
  }
}

export class ChatStreamInput {
  maxChars: i32;
  constructor(maxChars: i32) {
    this.maxChars = maxChars;
  }
}

export function readSelectCharFromInput(): ChatSelectInput {
  const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
  if (action != ChatInputAction.SELECT_CHAR) return new ChatSelectInput(0);
  const charPtr = load<u32>(inputBuffer + INPUT_OFFSET_CHAR_PTR);
  return new ChatSelectInput(charPtr);
}

export function readSendFromInput(): ChatSendInput {
  const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
  if (action != ChatInputAction.SEND) return new ChatSendInput(0);
  const textPtr = load<u32>(inputBuffer + INPUT_OFFSET_TEXT_PTR);
  return new ChatSendInput(textPtr);
}

export function readSendWithReplyFromInput(): ChatSendWithReplyInput {
  const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
  if (action != ChatInputAction.SEND_WITH_REPLY) return new ChatSendWithReplyInput(0, 0);
  const userTextPtr = load<u32>(inputBuffer + INPUT_OFFSET_CHAR_PTR);
  const replyTextPtr = load<u32>(inputBuffer + INPUT_OFFSET_TEXT_PTR);
  return new ChatSendWithReplyInput(userTextPtr, replyTextPtr);
}

export function readStreamFromInput(): ChatStreamInput {
  const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
  if (action != ChatInputAction.STREAM_STEP) return new ChatStreamInput(0);
  const maxChars = load<i32>(inputBuffer + INPUT_OFFSET_VAL);
  return new ChatStreamInput(maxChars);
}

export function writeStreamToOutput(ok: bool, done: bool, state: i32, chunkPtr: u32, pos: i32, total: i32): void {
  store<u8>(outputBuffer + OUTPUT_OFFSET_OK, ok ? 1 : 0);
  store<u8>(outputBuffer + OUTPUT_OFFSET_DONE, done ? 1 : 0);
  store<i32>(outputBuffer + OUTPUT_OFFSET_STATE, state);
  store<u32>(outputBuffer + OUTPUT_OFFSET_CHUNK_PTR, chunkPtr);
  store<i32>(outputBuffer + OUTPUT_OFFSET_STREAM_POS, pos);
  store<i32>(outputBuffer + OUTPUT_OFFSET_TOTAL, total);
}

export function clearBuffers(): void {
  memory.fill(inputBuffer, 0, INPUT_BUFFER_SIZE);
  memory.fill(outputBuffer, 0, OUTPUT_BUFFER_SIZE);
}
