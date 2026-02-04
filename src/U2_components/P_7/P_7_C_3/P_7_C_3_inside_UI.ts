import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '25px',

    top: '665px',

    width: '38px',

    height: '38px',

    zIndex: 2,

    padding: 0,

    border: 'none',

    background: 'transparent',

    cursor: 'pointer',

  });



  return { componentStyle };

}