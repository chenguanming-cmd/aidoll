import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '375px',

    top: '0px',

    width: '24px',

    height: '24px',

    zIndex: 1,

    cursor: 'pointer',

  });



  return { componentStyle };

}