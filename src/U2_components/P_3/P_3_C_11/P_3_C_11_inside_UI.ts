import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '45px',
  top: '520px',
  width: '379px',
  height: '55px',
  lineHeight: '55px',
  borderRadius: '15px 15px 0px 15px',
  // background: 'linear-gradient(-88.79deg, rgba(0,0,0,0.5) 0%,rgba(249,109,205,0.5) 100%)',
  background: 'radial-gradient(50% 50% at 50% 50%, rgba(249,109,205,0.5) 0%,rgba(0,0,0,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  // boxShadow: '0px 0px 20px 0px rgba(249,109,205,0.5)',
  fontFamily: 'PingFangSC-regular',
  zIndex: 3,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
});