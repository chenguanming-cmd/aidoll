import { IProps, SelectPayload } from './P_8_C_12_inside_Obj';

import { UnlockedCharacter } from './P_8_C_12_U9_domain';



type EmitFunction = (event: 'select', payload: SelectPayload) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const handleSelect = (character: UnlockedCharacter) => {

    emit('select', {

      characterId: character.id,

      characterData: character,

    });

  };



  return {

    handleSelect,

  };

}