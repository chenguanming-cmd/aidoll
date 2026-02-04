import { ref, watch } from 'vue';

import { IProps, IEmits } from './P_11_C_7_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const isVisible = ref(false);



  watch(() => props.imageUrl, (newUrl, oldUrl) => {

    if (newUrl && newUrl !== oldUrl) {

      isVisible.value = true;

    }

  });



  const handleAnimationEnd = () => {

    isVisible.value = false;

    emit('animationEnd');

  };



  return {

    isVisible,

    handleAnimationEnd,

  };

}