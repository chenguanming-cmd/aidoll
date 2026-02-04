// /U2_components/P_6/P_6_C_52/P_6_C_52_inside_Obj.ts
export interface IProps {
  /** 禁用摇杆 */
  disabled?: boolean;
  /** 自定义根容器 style（可覆盖默认定位/尺寸） */
  styleOverrides?: Partial<CSSStyleDeclaration> | Record<string, string | number>;
}

export interface IEmits {
  (e: 'pull'): void;   // 点击摇杆时触发
}
