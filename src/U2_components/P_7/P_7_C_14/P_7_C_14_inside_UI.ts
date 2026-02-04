import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '155px',

    top: '187px',

    width: '36px',

    height: '18px',

    lineHeight: '17px',

    color: 'rgba(255,214,0,1)',

    fontSize: '12px',

    textAlign: 'left',

    fontFamily: 'PingFangSC-regular',

    zIndex: 2,

  });



  return { componentStyle };

}