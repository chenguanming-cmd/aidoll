import { IProps } from './P_8_C_11_inside_Obj';

import { Character } from './P_8_C_11_U9_domain';



type EmitFunction = (event: 'selectCharacter', payload: { characterId: string | number, characterData: Character }) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const handleCharacterSelect = (character: Character) => {

    emit('selectCharacter', { 

      characterId: character.id, 

      characterData: character 

    });

  };



  return {

    handleCharacterSelect,

  };

}