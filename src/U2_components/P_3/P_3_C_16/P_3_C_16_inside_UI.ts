import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '20px',
  top: '752px',
  width: '404px',
  height: '55px',
  zIndex: 3,
  borderRadius: '15px 15px 15px 0px',
  // background: 'linear-gradient(-88.79deg, rgba(119,40,245,0.5) 0.99%,rgba(19,19,19,0.5) 98.07%)',
  background: 'radial-gradient(50% 50% at 50% 50%, rgba(119,40,245,0.3) 0%,rgba(0,0,0,0) 100%)',
  // boxShadow: '0px 0px 20px 0px rgba(137,63,255,0.5)',
  border: 'none',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  fontFamily: 'PingFangSC-regular',
  display: 'flex',
  alignItems: 'left',
  justifyContent: 'center',
});
