import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_40_inside_Obj';



export function useImage(props: IProps) {

  const imageStyle = computed((): CSSProperties => ({

    objectFit: props.fit,

  }));



  return { imageStyle };

}