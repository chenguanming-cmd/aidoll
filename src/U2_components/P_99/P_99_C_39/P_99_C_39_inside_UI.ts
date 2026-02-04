import { reactive, CSSProperties } from 'vue';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-55px',

    top: '765px',

    width: '304px',

    height: '55px',

    lineHeight: '55px',

    borderRadius: '15px',

    backgroundColor: 'rgba(59,11,47,0.34)',

    color: 'rgba(255,255,255,1)',

    fontSize: '20px',

    textAlign: 'center',

    boxShadow: '0px 0px 20px 0px rgba(251,95,202,1)',

    fontFamily: 'PingFangSC-bold',

    zIndex: 53,

    border: 'none',

    cursor: 'pointer',

  });



  return { componentStyle };

}