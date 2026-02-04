import { reactive, type CSSProperties } from 'vue';
import type { IProps } from './P_6_C_16_inside_Obj';
import type { IState } from './P_6_C_16_inside_State';

export function useP616UI(props: IProps, _state: IState) {
  const containerStyle = reactive<CSSProperties>({
    position: 'relative',
    alignSelf: 'flex-start',   // 角色侧对齐
    pointerEvents: 'none',
    zIndex: props.zIndex ?? 3,
    display: props.visible === false ? 'none' : 'block',
    background: 'transparent',
  });

  return { containerStyle };
}
