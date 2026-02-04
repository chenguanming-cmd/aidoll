import { IProps } from './P_11_C_4_inside_Obj';



type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



interface ImageLibraryProps {

  src?: string;

  fit?: Fit;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}



export function useImageLibrary(props: IProps) {

  const adaptToLibrary = (componentProps: IProps): ImageLibraryProps => {

    return {

      src: componentProps.src,

      fit: 'cover',

    };

  };



  return {

    adaptToLibrary,

  };

}