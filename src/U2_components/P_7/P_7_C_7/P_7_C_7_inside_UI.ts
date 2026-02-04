import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    width: '100%',

    height: props.height || '200px', // Default height if not provided

    position: 'relative',

  }));



  return { componentStyle };

}