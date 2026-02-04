import { computed, CSSProperties } from 'vue';

import { IProps, IEmits } from './P_99_C_41_inside_Obj';



export function useImageBehavior(props: IProps, emit: IEmits) {

  const imageStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    objectFit: props.fit || 'fill', 

  }));



  const handleLoad = (event: Event) => {

    emit('load', event);

  };



  const handleError = (event: Event) => {

    emit('error', event);

  };

  

  return {

    imageStyle,

    handleLoad,

    handleError,

  };

}