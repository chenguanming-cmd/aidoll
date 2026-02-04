import { ChatState, getState, setState } from './ChatFSM';

let selectedCharId: string = 'R02';
let lastUserText: string = '';
let replyText: string = '';
let lastChunk: string = '';
let streamPos: i32 = 0;

export function setCharacter(charId: string): void {
  if (charId.length > 0) selectedCharId = charId;
}

export function getCharacter(): string {
  return selectedCharId;
}

export function startSend(userText: string): void {
  lastUserText = userText;
  setState(ChatState.THINKING);

  replyText = buildReply(selectedCharId, lastUserText);
  streamPos = 0;
  setState(ChatState.STREAMING);
}

export function startSendWithReply(userText: string, reply: string): void {
  lastUserText = userText;
  setState(ChatState.THINKING);

  replyText = reply.length > 0 ? reply : buildReply(selectedCharId, lastUserText);
  streamPos = 0;
  setState(ChatState.STREAMING);
}

export function streamNext(maxChars: i32): string {
  if (getState() != ChatState.STREAMING) return '';
  const total = replyText.length;
  if (streamPos >= total) return '';

  const step = maxChars > 0 ? maxChars : 6;
  const end = streamPos + step;
  const chunk = replyText.substring(streamPos, end > total ? total : end);
  lastChunk = chunk;
  streamPos = end > total ? total : end;

  if (streamPos >= total) {
    setState(ChatState.IDLE);
  }

  return lastChunk;
}

export function getStreamPos(): i32 {
  return streamPos;
}

export function getTotalLen(): i32 {
  return replyText.length;
}

export function isDone(): bool {
  return getState() == ChatState.IDLE && streamPos >= replyText.length;
}

function buildReply(charId: string, userText: string): string {
  if (userText.length == 0) return `(${charId}) 我在。`;
  if (userText.length > 180) userText = userText.substring(0, 180);
  return `(${charId}) 我听到你说：“${userText}”。我在这儿，继续聊吧。`;
}
