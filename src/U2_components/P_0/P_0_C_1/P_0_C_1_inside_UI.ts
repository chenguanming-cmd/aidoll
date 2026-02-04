import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    top: 0,

    left: 0,

    width: '100%',

    height: '100%',

    overflow: 'hidden',

  });



  const mediaStyle = reactive<CSSProperties>({

    width: '100%',

    height: '100%',

    objectFit: 'cover',

  });



  return {

    componentStyle,

    mediaStyle,

  };

}