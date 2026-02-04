import { Component } from 'vue';



export interface Character {

  id: string | number;

  name: string;

  src: string; // The image source for the avatar

  [key: string]: any;

}



export interface IProps {

  characterData: Character;

  // Library component CL_4 props

  icon?: string | Component;

  size?: number | 'large' | 'default' | 'small';

  shape?: 'circle' | 'square';

  srcSet?: string;

  alt?: string;

  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

}