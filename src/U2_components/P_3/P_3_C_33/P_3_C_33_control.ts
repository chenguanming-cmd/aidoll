import { onMounted } from 'vue';
import type { IProps, IEmits } from './P_3_C_33_inside_Obj';
import { useStore } from './P_3_C_33_U4_store';

export function useControl(props: IProps, emit: IEmits) {
  const { fetchChapters, validateChapter } = useStore();

  onMounted(() => {
    fetchChapters();
  });

  const handleClose = () => {
    emit('update:modelValue', false);
  };

  const handleSelectChapter = (chapter: any) => {
    validateChapter({ id: chapter.id });
    handleClose();
  };

  return {
    handleClose,
    handleSelectChapter,
  };
}