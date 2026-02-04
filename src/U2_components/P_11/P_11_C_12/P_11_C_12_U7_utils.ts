import { IProps } from './P_11_C_12_inside_Obj';



interface ButtonLibraryProps {

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

  icon?: string | object;

  color?: string;

  tag?: string;

}



export function useButtonLibrary(props: IProps) {



  const adaptToProps = (libraryProps: ButtonLibraryProps): IProps => {

    return {

      disabled: libraryProps.disabled,

    };

  };



  const adaptToLibrary = (componentProps: IProps): ButtonLibraryProps => {

    return {

      disabled: componentProps.disabled,

    };

  };



  return {

    adaptToProps,

    adaptToLibrary,

  };

}