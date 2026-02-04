import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '355px',

    top: '139px',

    width: '85px',

    height: '85px',

    zIndex: 2,

    cursor: 'pointer',

  });



  return { componentStyle };

}