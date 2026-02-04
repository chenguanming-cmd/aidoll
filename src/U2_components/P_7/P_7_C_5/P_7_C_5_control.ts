import { IProps } from './P_7_C_5_inside_Obj';

export function useControl(props: IProps, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = (evt: MouseEvent) => {
    // [Fix] 移除 navigation 调用，解决 "未在 navigationMap 中找到组件ID" 报错
    // [Fix] 移除内部 API 调用
    emit('click', evt);
  };

  return {
    handleClick,
  };
}