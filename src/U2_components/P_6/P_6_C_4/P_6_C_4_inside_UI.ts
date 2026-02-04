import { CSSProperties, Ref, computed } from "vue";
import { IProps } from "./P_6_C_4_inside_Obj";

export function useUI(_: IProps, isBoostActive?: Ref<boolean>) {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    top: '30px',
    left: '0px',
    width: '100%',
    height: '100px',
    zIndex: 3,
    opacity: isBoostActive?.value ? 1 : 0.2,
    transform: isBoostActive?.value ? 'scale(0.8)' : 'scale(0.5)',
    transformOrigin: 'bottom left', // ⬅️ 改这里：左上为缩放原点
    transition: 'opacity .25s ease, transform .25s ease',
    willChange: 'opacity, transform',
  }));
  return { containerStyle };
}
