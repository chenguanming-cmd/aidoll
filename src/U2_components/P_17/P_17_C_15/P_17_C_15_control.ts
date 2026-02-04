import { IProps } from './P_17_C_15_inside_Obj';
import { buttonImagePath } from './P_17_C_15_U6_assets';

export function useControl(props: IProps, emit: (event: 'click', ...args: any[]) => void) {
  // [FID_P17_C15_001] 点击触发弹窗 (Page 监听并调用 S_17_2 Store)
  const handleClick = (evt: MouseEvent) => {
    emit('click', evt);
  };

  // [FID_P17_C15_002]
  return {
    handleClick,
    iconPath: buttonImagePath,
  };
}