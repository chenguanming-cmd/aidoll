import { CSSProperties } from 'vue';

import { IProps } from './P_11_C_3_inside_Obj';



interface CardLibraryProps {

  header?: string;

  footer?: string;

  bodyStyle?: CSSProperties;

  shadow?: 'always' | 'never' | 'hover';

  headerClass?: string;

  bodyClass?: string;

  footerClass?: string;

}



export function useCardLibrary(props: IProps) {

  const adaptToLibrary = (componentProps: IProps): CardLibraryProps => {

    return {

      header: componentProps.collectibleData.characterName,

      footer: `Rarity: ${componentProps.collectibleData.rarity}`,

      shadow: 'hover',

    };

  };



  return {

    adaptToLibrary,

  };

}