import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '45px',
  top: '378px', // 第一选项的位置
  width: '350px',
  height: '66px',
  lineHeight: '66px',
  background: 'radial-gradient(50% 50% at 50% 50%, rgba(164,0,113,1) 0%,rgba(72,18,56,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  fontFamily: 'PingFangSC-regular',
  zIndex: 4,
  border: 'none',
  borderRadius: '0px',
  cursor: 'pointer',
});