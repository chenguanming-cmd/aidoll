import { navigateToUserPage } from './P_1_C_21_U5_router';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
import { emitComponentClick } from '@/U9_domain/DC/core/EventDispatcher';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = () => {
    emit('click');
    // 预加载事件：按钮被点击（不改变业务逻辑，仅触发预加载）
    try {
      const ctx = getDefaultContext();
      emitComponentClick('P_1_C_21', ctx);
    } catch {}
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}
