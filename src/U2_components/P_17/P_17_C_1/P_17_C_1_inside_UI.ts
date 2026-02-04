import { reactive, CSSProperties } from 'vue';



export function useElementStyles() {

  const elementStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '58px',

    top: '466px',

    width: '73px',

    height: '45px',

    zIndex: 3,

  });



  return { elementStyle };

}