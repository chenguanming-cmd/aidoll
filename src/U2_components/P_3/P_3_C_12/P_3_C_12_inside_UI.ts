import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '30px',
  top: '560px',
  width: '379px',
  height: '50px',
  lineHeight: '50px',
  background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,1) 0%,rgba(0,0,0,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  fontFamily: 'PingFangSC-regular',
  boxShadow: 'rgba(255,255,255,1)',
  zIndex: 6,
});