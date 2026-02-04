import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_12_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = computed((): CSSProperties => ({

    display: 'flex',

    flexDirection: props.direction === 'vertical' ? 'column' : 'row',

    flexWrap: 'wrap',

    gap: '10px',

    padding: '10px',

  }));



  return { containerStyle };

}