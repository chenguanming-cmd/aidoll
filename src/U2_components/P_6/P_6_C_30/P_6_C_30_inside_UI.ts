// useComponentStyles.ts (假设在 './P_6_C_30_inside_UI')
import { computed, CSSProperties } from 'vue';
// 假设 IProps 包含了 'disabled' 和 'text'
import { IProps } from './P_6_C_30_inside_Obj'; 

export function useComponentStyles(props: IProps) {
  // 当父组件把文案改为 "Sent☑️" 时，进入“已发送”状态
  const isSent = computed(() => (props.text ?? '').trim() === 'Sent☑️');

  const containerStyle = computed<CSSProperties>(() => {
    // 检查是否处于非活动状态（已发送或已禁用）
    const isInactive = props.disabled || isSent.value;

    return {
      position: 'absolute',
      left: '15px',
      top: '50px',
      width: '365px',
      height: '53px',
      lineHeight: '50px',
      borderRadius: '15px',
      // ✅ 已发送：纯黑底；否则保留原渐变
      background: isSent.value
        ? '#000'
        : 'transparent',
      color: '#fff',
      fontSize: '16px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      zIndex: 4,
      border: 'none',
      cursor: isInactive ? 'not-allowed' : 'pointer',
      // ✅ 已发送保持 100% 不透明，确保“纯黑”
      opacity: isSent.value ? 1 : (props.disabled ? 0.5 : 1),
      padding: '1px', // ✅ 为霓虹光效描边留出空间
      transform: 'translate3d(0,0,0)', // ✅ 提升合成层性能

      // --- 修改后的 boxShadow 逻辑 ---
      // 非活动时：移除所有光效
      // 活动时：应用基础光效（动画将基于此进行）
      boxShadow: isInactive 
        ? 'none' 
        : `
            0 0 4px rgba(255, 182, 226, 0.9),
            0 0 8px rgba(255, 182, 226, 0.7),
            0 0 15px rgba(255, 182, 226, 0.5),
            0 0 25px rgba(255, 182, 226, 0.3)
          `,
      
      // 移除了 'animation' 属性，因为它现在由 .vue 文件中的 CSS 类控制
    };
  });

  return { containerStyle, isSent };
}