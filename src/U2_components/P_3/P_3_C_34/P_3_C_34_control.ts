import { IProps, IChapter } from './P_3_C_34_inside_Obj';
import { useLocalState } from './P_3_C_34_inside_State';
import { useStore } from './P_3_C_34_U4_store';
import { useRouter } from './P_3_C_34_U5_router';

export function useControl(props: IProps, emit: IChapter) {
  const { state, setSelectedChapter, setUnlockTipVisible } = useLocalState();
  const { validateChapter, currentChapterStatus } = useStore();
  const { navigateToChapter } = useRouter();

  const handleSelectChapter = (chapter: any) => {
    setSelectedChapter(chapter);
  };

  const handleChapterConfirmation = async () => {
    if (!state.selectedChapter) return;

    await validateChapter(state.selectedChapter.string);
    
    // This assumes the store updates currentChapterStatus reactively
    if (currentChapterStatus.value?.isUnlocked) {
      emit('confirm', state.selectedChapter.id);
      navigateToChapter(state.selectedChapter.id);
    } else {
      setUnlockTipVisible(true);
      // Hide tip after a delay
      setTimeout(() => setUnlockTipVisible(false), 3000);
    }
  };
  
  const onScroll = ({ scrollTop, scrollLeft }: { scrollTop: number; scrollLeft: number }) => {
    console.log('Scrolled:', { scrollTop, scrollLeft });
  };

  return {
    selectedChapter: state.selectedChapter,
    isUnlockTipVisible: state.isUnlockTipVisible,
    handleSelectChapter,
    handleChapterConfirmation,
    onScroll,
  };
}