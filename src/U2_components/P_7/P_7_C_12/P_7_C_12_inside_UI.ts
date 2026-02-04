import { reactive, CSSProperties } from 'vue';



export function useElementStyles() {

  const elementStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '479px',

    width: '90px',

    height: '20px',

    lineHeight: '19px',

    backgroundColor: 'rgba(0,0,0,0.5)',

    color: 'rgba(251,95,202,1)',

    fontSize: '13px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 2,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    boxSizing: 'border-box',

    fontStyle: 'normal',

  });



  return { elementStyle };

}