// /U2_components/P_6/P_6_C_31/P_6_C_31_inside_UI.ts
import { computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_31_inside_Obj';

export function useComponentStyles(props: IProps) {
  // 假设 IProps 包含 'text' 和 'disabled'
  const isSent = computed(() => (props.text ?? '').trim() === 'Sent☑️');

  const containerStyle = computed<CSSProperties>(() => {
    // 检查是否处于非活动状态（已发送或已禁用）
    const isInactive = props.disabled || isSent.value;

    return {
      // 基础样式 (从你之前的例子复制)
      position: 'absolute',
      left: '15px',
      top: '125px',
      width: '365px',
      height: '53px',
      lineHeight: '50px',
      borderRadius: '15px',
      background: isSent.value
        ? '#000'
        : 'transparent',
      color: '#fff',
      fontSize: '16px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      zIndex: 4,
      border: 'none',
      padding: '1px',
      transform: 'translate3d(0,0,0)',

      // ✅ 状态控制
      cursor: isInactive ? 'not-allowed' : 'pointer',
      opacity: isSent.value ? 1 : (props.disabled ? 0.5 : 1),

      // ✅ 动画样式控制
      // 非活动时：移除所有光效
      // 活动时：应用基础光效 (这将是动画 'from' 的状态)
      boxShadow: isInactive 
        ? 'none' 
        : `
            0 0 4px rgba(255, 182, 226, 0.9),
            0 0 8px rgba(255, 182, 226, 0.7),
            0 0 15px rgba(255, 182, 226, 0.5),
            0 0 25px rgba(255, 182, 226, 0.3)
          `,
      
    };
  });

  return { containerStyle };
}