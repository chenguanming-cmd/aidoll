import { IProps } from './P_17_C_14_inside_Obj';

export function useControl(props: IProps, emit: (event: 'click', ...args: any[]) => void) {
  // [FID_P17_C14_002] 逻辑：点击时将事件向上传递给 Page，由 Page 调用 Store
  const handleClick = (evt: MouseEvent) => {
    if (!props.disabled) {
       emit('click', evt);
    }
  };

  return {
    handleClick,
  };
}