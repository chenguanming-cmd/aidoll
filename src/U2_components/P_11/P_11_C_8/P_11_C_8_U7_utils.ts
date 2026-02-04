import { IProps } from './P_11_C_8_inside_Obj';



type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

type TextSize = 'large' | 'default' | 'small';



interface TextLibraryProps {

  type?: TextType;

  size?: TextSize;

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}



export function useTextLibrary(props: IProps) {

  const adaptToLibrary = (componentProps: IProps): TextLibraryProps => {

    return {

      tag: 'div',

    };

  };



  return {

    adaptToLibrary,

  };

}