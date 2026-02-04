import { IProps } from './P_11_C_2_inside_Obj';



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



  const adaptToLibrary = (componentProps: IProps): ButtonLibraryProps => {

    return {

      icon: componentProps.itemData.iconUrl,

      circle: true 

    };

  };



  return {

    adaptToLibrary,

  };

}