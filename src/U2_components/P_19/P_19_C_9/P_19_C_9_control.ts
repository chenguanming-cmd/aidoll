import { IProps } from './P_19_C_9_inside_Obj';

export function useControl(props: IProps, emit: (event: 'share') => void) {
  const handleClick = () => {
    // 仅通知父组件点击了分享，不传递 payload，数据由 Store 管理
    emit('share');
  };

  return { handleClick };
}