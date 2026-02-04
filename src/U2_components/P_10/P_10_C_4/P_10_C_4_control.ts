import type { IProps, IEmits } from './P_10_C_4_inside_Obj';
// [Fix] Removed service import

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    emit('click');
    // [Fix] Removed internal fetch call (fetchCharacterCollection)
  };
  return {
    handleClick,
  };
}