import { navigateToUserPage } from './P_99_C_4_U5_router';
import { IProps, IEmits } from './P_99_C_4_inside_Obj';
export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    // 恢复发送 'select' 事件
    emit('select');

    // 同时执行路由跳转
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}
