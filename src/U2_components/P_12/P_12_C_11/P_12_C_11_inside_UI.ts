import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
      position: 'relative',
      width: '70px', // 设定一个符合布局的尺寸
      height: '70px',
      cursor: 'pointer',
  });

  const avatarContainerStyle = reactive<CSSProperties>({
    width: '70px',
    height: '70px',
    // 样式来自 YAML (P_12_E_10)
    borderRadius: '50px', // 实现圆形
    border: '2px solid rgba(187,187,187,1)',
    overflow: 'hidden', // 确保内部图片也被裁剪为圆形
  });

  const imageStyle = reactive<CSSProperties>({
      width: '100%',
      height: '100%',
      objectFit: 'cover', // 对应 Avatar 的 fit='cover' 功能
  });
  
  return { componentStyle, avatarContainerStyle, imageStyle };
}