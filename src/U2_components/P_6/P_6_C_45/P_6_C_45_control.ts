import { IProps, IEmits } from './P_6_C_45_inside_Obj';
import { useCharacterDomain } from './P_6_C_45_U9_domain';

export function useControl(props: IProps, emit: IEmits) {
  const { sendEmoji } = useCharacterDomain();

  const handleClick = () => {
    // Only emit and send if there is actual emoji data
    if (props.emojiData) {
      sendEmoji(props.emojiData);
      emit('click', { emojiId: props.emojiData.id, emojiUrl: props.emojiData.url });
    }
  };

  return {
    handleClick,
  };
}