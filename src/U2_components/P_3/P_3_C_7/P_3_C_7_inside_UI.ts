import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '20px',
  top: '373px',
  width: '340px',
  height: '55px',
  lineHeight: '55px',
  borderRadius: '15px 15px 15px 0px',
  // background: 'linear-gradient(-88.79deg, rgba(255,255,255,0) 0.99%,rgba(0,0,0,0.5) 98.07%)',
  background: 'radial-gradient(50% 50% at 50% 50%, rgba(19,19,19,1) 0%,rgba(0,0,0,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  // boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',
  fontFamily: 'PingFangSC-regular',
  zIndex: 3,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
});