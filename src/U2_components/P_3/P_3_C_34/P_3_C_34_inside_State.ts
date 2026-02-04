import { reactive, toRefs } from 'vue';
import { IChapter } from './P_3_C_34_inside_Obj';

interface ILocalState {
  selectedChapter: IChapter | null;
  isUnlockTipVisible: boolean;
}

const state = reactive<ILocalState>({
  selectedChapter: null,
  isUnlockTipVisible: false,
});

export function useLocalState() {
  const setSelectedChapter = (chapter: IChapter | null) => {
    state.selectedChapter = chapter;
  };

  const setUnlockTipVisible = (isVisible: boolean) => {
    state.isUnlockTipVisible = isVisible;
  };

  return {
    state: toRefs(state),
    setSelectedChapter,
    setUnlockTipVisible,
  };
}