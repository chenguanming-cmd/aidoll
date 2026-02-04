import { computed, CSSProperties } from 'vue';
import { IProps } from './P_3_C_33_inside_Obj';

export function useUI(props: IProps) {
  // 蒙版样式 (不变)
  const maskStyle = computed<CSSProperties>(() => ({
    position: 'fixed',
    inset: 0, // 等同于 top:0, left:0, right:0, bottom:0
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 99,
  }));

  // 内容容器样式 (修正：给一个固定的尺寸)
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    // --- 核心修正：定义一个“舞台”的尺寸 ---
    width: '440px',
    height: '800px', // 高度要足够容纳所有元素
    zIndex: 100,
  }));

  // P_3_E_33 标题样式 (修正：使用相对于新容器的坐标)
  const p3E33Style = computed<CSSProperties>(() => ({
    position: 'absolute',
    // 原始 left: 84px, top: 286px。在440x800的容器内，这些值是合理的
    left: '84px',
    top: '286px',
    width: '272px',
    height: '23px',
    lineHeight: '23px',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 6,
  }));

  const p3E33Text = 'Please select the chapter to jump to';

  return {
    maskStyle,
    containerStyle,
    p3E33Style,
    p3E33Text,
  };
}