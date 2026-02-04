import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-45px',

    top: '680px',

    width: '283px',

    height: '21px',

    lineHeight: '21px',

    color: 'rgba(255,255,255,1)',

    fontSize: '15px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 53,

  });



  return { componentStyle };

}