import { IProps, IEmits } from './P_6_C_23_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleOpenShare = () => {
    emit('openShare');
  };

  const handleNavigateFavorites = () => {
    emit('navigateFavorites');
  };

  const handleOpenGifts = () => {
    emit('openGifts');
  };

  const handleOpenEmojis = () => {
    emit('openEmojis');
  };

  return {
    handleOpenShare,
    handleNavigateFavorites,
    handleOpenGifts,
    handleOpenEmojis,
  };
}