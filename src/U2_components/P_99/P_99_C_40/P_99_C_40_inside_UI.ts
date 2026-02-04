import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-100px',

    top: '101px',

    width: '390px',

    height: '755px',

    zIndex: 50,

  });



  return { componentStyle };

}