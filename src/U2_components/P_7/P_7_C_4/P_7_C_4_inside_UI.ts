import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '27px',

    top: '730px',

    width: '35px',

    height: '35px',

    zIndex: 2,

    padding: 0,

    border: 'none',

    background: 'transparent',

    cursor: 'pointer',

  });



  return { componentStyle };

}