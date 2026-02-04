import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '190px',

    top: '80px',

    width: '59px',

    height: '28px',

    zIndex: 50,

  });



  const textStyle = reactive<CSSProperties>({

    width: '100%',

    height: '100%',

    lineHeight: '28px',

    color: 'rgba(143,143,143,1)',

    fontSize: '16px',

    textAlign: 'left',

    fontFamily: 'PingFangSC-regular',

  });



  return { componentStyle, textStyle };

}