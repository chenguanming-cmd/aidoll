import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    width: '75px',

    height: '21px',

    zIndex: 51,

  });



  return { componentStyle };

}