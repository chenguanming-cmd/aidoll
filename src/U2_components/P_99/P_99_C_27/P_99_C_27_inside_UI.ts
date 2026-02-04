import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_27_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4px',
    borderRadius: '8px',
    position: 'absolute',  // 让它脱离文档流放在指定位置
    top: '115px',            // 根据需求调整位置
    left: '18px',
    zIndex: 5,               // 高于 scroll-host
    width: '400px',   // 🔹 这里改宽度
	height: '40px'
  }));
  return { containerStyle };
}
