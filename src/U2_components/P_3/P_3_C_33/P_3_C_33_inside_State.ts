import { reactive } from 'vue';

export interface IState {
  chapters: Array<any> | null;
  isLoading: boolean | null;
  currentChapterStatus: object | null;
}

export function useLocalState() {
  const state: IState = reactive({
    chapters: null,
    isLoading: false,
    currentChapterStatus: null,
  });
  return {
    state,
  };
}