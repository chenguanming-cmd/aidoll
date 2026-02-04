import { Character } from './P_8_C_13_U9_domain';



export type AvatarSize = 'large' | 'default' | 'small';

export type AvatarShape = 'circle' | 'square';

export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  characterData: Character;

  isSelected?: boolean;

  icon?: string | object;

  size?: number | AvatarSize;

  shape?: AvatarShape;

  srcSet?: string;

  fit?: ImageFit;

}



export interface ClickPayload {

  characterId: string | number;

  characterData: Character;

}