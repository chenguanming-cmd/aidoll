import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  // Style for the icon element P_12_E_3

  const iconStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '355px',

    top: '310px',

    width: '25px',

    height: '25px',

    zIndex: 2,

    cursor: 'pointer',

  });



  return { iconStyle };

}