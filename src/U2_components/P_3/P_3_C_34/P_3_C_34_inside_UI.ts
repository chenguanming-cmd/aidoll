import { computed, CSSProperties } from 'vue';

export function useUI() {
  // P_3_E_34: 当前章节名
  const p3e34Style = computed<CSSProperties>(() => ({
    position: 'absolute', left: '0px', top: '466px', width: '100%', height: '23px',
    lineHeight: '23px', color: 'rgba(255,255,255,1)', fontSize: '16px',
    textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 6,
  }));

  // P_3_E_35: 下一章节名
  const p3e35Style = computed<CSSProperties>(() => ({
    position: 'absolute', left: '0', top: '416px', width: '100%', height: '25px',
    lineHeight: '20px', color: 'rgba(143,143,143,1)', fontSize: '14px',
    textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 6,
  }));

  // P_3_E_36: 下2个章节名
  const p3e36Style = computed<CSSProperties>(() => ({
    position: 'absolute', left: '0', top: '366px', width: '100%', height: '25px',
    lineHeight: '20px', color: 'rgba(93,93,93,1)', fontSize: '14px',
    textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 6,
  }));
  
  // P_3_E_37: 上一章节名 (表格中 E37 与 E36 样式重复，这里做了区分)
  const p3e37Style = computed<CSSProperties>(() => ({
    position: 'absolute', left: '0px', top: '516px',
    width: '100%', height: '25px',
    lineHeight: '20px', color: 'rgba(143,143,143,1)', fontSize: '14px',
    textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 6,
  }));

  // P_3_E_38: 上2个章节名
  const p3e38Style = computed<CSSProperties>(() => ({
    position: 'absolute', left: '0px', top: '566px', width: '100%', height: '25px',
    lineHeight: '20px', color: 'rgba(93,93,93,1)', fontSize: '14px',
    textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 6,
  }));

  return {
    p3e34Style,
    p3e35Style,
    p3e36Style,
    p3e37Style,
    p3e38Style,
  };
}