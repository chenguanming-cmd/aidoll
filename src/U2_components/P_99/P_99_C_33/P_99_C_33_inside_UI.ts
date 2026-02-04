import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '360px',

    top: '80px',

    width: '60px',

    height: '25px',

    zIndex: 50,

    cursor: 'pointer',

  });



  return { componentStyle };

}