import { IProps } from './P_11_C_9_inside_Obj';



interface RateLibraryProps {

  'model-value'?: number;

  max?: number;

  allowHalf?: boolean;

  colors?: string[] | Record<number, string>;

  icons?: (string | object)[] | Record<number, string | object>;

  disabled?: boolean;

  showText?: boolean;

  showScore?: boolean;

  clearable?: boolean;

}



export function useRateLibrary(props: IProps) {

  const adaptToLibrary = (componentProps: IProps): RateLibraryProps => {

    return {

      'model-value': componentProps.level ?? 0,

      disabled: true,

      max: 10, 

    };

  };



  return {

    adaptToLibrary,

  };

}