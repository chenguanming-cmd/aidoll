import { UnlockedCharacter } from './P_8_C_12_U9_domain';



export interface IProps {

  unlockedCharacters: UnlockedCharacter[];

  selectedCharacterId?: string | number;

  direction?: 'horizontal' | 'vertical';

}



export interface SelectPayload {

  characterId: string | number;

  characterData: UnlockedCharacter;

}