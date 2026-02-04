import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '130px',

    top: '175px',

    width: '30px',

    height: '30px',

    zIndex: 2,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    fontStyle: 'normal',

  });



  return { componentStyle };

}