import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const layoutStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '360px',

    top: '10px',

    width: '24px',

    height: '24px',

    zIndex: 51,

    cursor: 'pointer',

  });



  return { layoutStyle };

}