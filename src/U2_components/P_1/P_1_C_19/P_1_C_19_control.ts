import { useAssets } from './P_1_C_19_U6_assets';
import { showActivityPopup } from './P_1_C_19_U5_router';

import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';

export function useControl(props: any, emit: any) {
  const { getIconPath } = useAssets();

  // 确保资源文件夹中有 P_1_E_16.png
  const iconPath = getIconPath('P_1_E_16');

  const handleClick = () => {
    // 触发预加载逻辑
    CommandExecutor.getInstance().dispatch('P_1_C_19 点击');

    emit('click');
    // 调用路由跳转，进入 P_14
    showActivityPopup();
  };

  return {
    handleClick,
    iconPath,
  };
}