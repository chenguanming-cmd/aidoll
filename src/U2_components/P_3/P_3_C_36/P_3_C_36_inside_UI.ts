import { computed, CSSProperties } from 'vue';
import { IProps } from './P_3_C_36_inside_Obj';

export function useUI(props: IProps) {
  // 修正：样式完全按照设计稿 P_3_E_40 更新
  const alertStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    left: '90px',
    top: '727px',
    width: '260px',
    height: '19px',
    lineHeight: '19px',
    color: 'rgba(154,154,154,1)',
    fontSize: '13px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 6,
  }));

  // 修正：文字内容更新
  const textContent = 'Please complete the previous chapter first.';

  return {
    alertStyle,
    textContent,
  };
}