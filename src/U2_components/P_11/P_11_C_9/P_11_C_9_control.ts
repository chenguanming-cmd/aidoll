import { IProps } from './P_11_C_9_inside_Obj';

import { useRarityDisplay } from './P_11_C_9_inside_utils';



export function useControl(props: IProps) {

  const { displayValue } = useRarityDisplay(props);

  

  return {

    displayValue,

  };

}