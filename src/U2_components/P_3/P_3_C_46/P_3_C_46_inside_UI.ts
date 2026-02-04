import { computed, CSSProperties } from 'vue';

// 调整位置：显示在剧情页面的上方，用于展示 Hook 问题
const elementStyle: CSSProperties = {
  position: 'absolute',
  left: '2px',
  top: '500px', // 比 P_3_C_39 略高
  width: '437px',
  height: 'auto', // 高度自适应
  minHeight: '23px',
  lineHeight: '30px',
  color: 'rgba(255,255,255,1)', // 白色字体
  fontSize: '18px', // 略大一点
  textAlign: 'center',
  fontWeight: 'bold',
  fontFamily: 'PingFangSC-regular',
  zIndex: 10, // 高层级，确保不被遮挡
  textShadow: '0px 0px 5px rgba(0,0,0,0.8)' // 增加阴影保证可读性
};

export function useTextStyles() {
  const textStyle = computed(() => elementStyle);

  return {
    textStyle,
  };
}