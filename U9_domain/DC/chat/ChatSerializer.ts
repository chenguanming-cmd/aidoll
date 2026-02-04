import { ChatWasmAdapter } from './ChatWasmAdapter';

export type ChatSelectResult = {
  ok: boolean;
  state: number;
};

export type ChatSendResult = {
  ok: boolean;
  state: number;
  pos: number;
  total: number;
};

export type ChatStreamResult = {
  ok: boolean;
  done: boolean;
  state: number;
  chunk: string;
  pos: number;
  total: number;
};

export class ChatSerializer {
  static async selectChar(characterId: string): Promise<ChatSelectResult> {
    const wasm = ChatWasmAdapter.getInstance();
    await wasm.init();
    return wasm.selectChar(characterId);
  }

  static async send(text: string): Promise<ChatSendResult> {
    const wasm = ChatWasmAdapter.getInstance();
    await wasm.init();
    return wasm.send(text);
  }

  static async sendWithReply(userText: string, replyText: string): Promise<ChatSendResult> {
    const wasm = ChatWasmAdapter.getInstance();
    await wasm.init();
    return wasm.sendWithReply(userText, replyText);
  }

  static async streamStep(maxChars: number): Promise<ChatStreamResult> {
    const wasm = ChatWasmAdapter.getInstance();
    await wasm.init();
    return wasm.streamStep(maxChars);
  }
}
