import { useAssets } from './P_1_C_16_U6_assets';

export function useControl(props: any, emit: any) {
  const { getIconPath } = useAssets();
  // 确认此处图片ID 'P_1_E_14' 在资源文件夹中存在
  const iconPath = getIconPath('P_1_E_14');

  const handleClick = () => {
    // 点击时向父组件抛出事件
    emit('click');
  };

  return {
    handleClick,
    iconPath,
  };
}