import { computed, CSSProperties } from 'vue';
import type { IProps } from './P_6_C_1_inside_Obj';

export function useUI(_props: IProps) {
  // 取消位移逻辑：固定在页面容器起点，不再使用 topPosition / transitionMs
  const layoutStyle = computed<CSSProperties>(() => {
    return {
      position: 'absolute',
      top: '30px',
      left: '0px',
      width: '100%',
      height: '100%',

    };
  });

  return { layoutStyle };
}
