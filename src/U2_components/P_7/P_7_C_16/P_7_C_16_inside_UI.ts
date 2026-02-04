// 文件路径: P_7_C_16/P_7_C_16_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_7_C_16_inside_Obj';
export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'relative',
    
    // ✅ 尺寸已更新为您的最终要求
    width: props.width || '150px',
    height: props.height || '220px',
    
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
  });
  return { componentStyle };
}