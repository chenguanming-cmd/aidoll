import { IProps, IState } from './P_4_C_10_inside_Obj';
import { Emits } from './P_4_C_10_inside_Obj';

export function useControl(props: IProps, emit: Emits, state: IState) {
  const handleLoad = (event: Event) => {
    state.isLoading.value = false;
    state.hasError.value = false;
    emit('load', event);
  };

  const handleError = (event: Event) => {
    state.isLoading.value = false;
    state.hasError.value = true;
    emit('error', event);
  };

  const handlePreview = () => {
    if (props.previewSrcList && props.previewSrcList.length > 0) {
      state.showPreview.value = true;
    }
  };

  return {
    handleLoad,
    handleError,
    handlePreview,
  };
}