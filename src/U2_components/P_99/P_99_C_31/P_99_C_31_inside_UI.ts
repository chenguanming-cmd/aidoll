import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '54px',

    top: '80px',

    width: '30px',

    height: '30px',

    zIndex: 50,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    fontSize: '16px', 

    color: 'rgba(210,185,150,1)',     

    cursor: 'pointer',

  });



  return { componentStyle };

}