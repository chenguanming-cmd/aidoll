export enum ChatState {
  IDLE = 0,
  THINKING = 1,
  STREAMING = 2,
}

let state: ChatState = ChatState.IDLE;

export function getState(): ChatState {
  return state;
}

export function setState(next: ChatState): void {
  state = next;
}

