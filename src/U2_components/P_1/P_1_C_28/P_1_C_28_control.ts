// P_1_C_28_control.ts
import { P_1_C_28_Props, P_1_C_28_Emits } from './P_1_C_28_inside_Obj';
import { navigateToCharacterChat } from './P_1_C_28_U5_router';

export function useControl(props: typeof P_1_C_28_Props, emit: typeof P_1_C_28_Emits) {
  
  const handleClick = () => {
    if (props.characterData && props.characterData.id) {
      const characterId = props.characterData.id;
      // Emit click event with character ID
      emit('click', { characterId });
      
      // Behavior B-025: ON CLICK, NAVIGATE to this character's chat room.
      navigateToCharacterChat(characterId);
    }
  };

  return {
    handleClick,
  };
}
