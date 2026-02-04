import { IProps } from './P_12_C_1_inside_Obj';



type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



interface AvatarLibraryProps {

  icon?: string | object;

  size?: number | 'large' | 'default' | 'small';

  shape?: 'circle' | 'square';

  src?: string;

  srcSet?: string;

  alt?: string;

  fit?: Fit;

}



export function useAvatarLibrary(props: IProps) {

  const adaptToLibrary = (componentProps: IProps): AvatarLibraryProps => {

    return {

      src: componentProps.src,

      shape: 'circle',

      fit: 'cover',

    };

  };



  return {

    adaptToLibrary,

  };

}