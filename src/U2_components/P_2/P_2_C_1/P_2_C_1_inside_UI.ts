import type { CSSProperties } from 'vue';

export const ui: { P_2_E_1_style: CSSProperties } = {
  P_2_E_1_style: {
    position: 'absolute',
    left: '0px',
    top: '0px',
    width: '100%', // 适配父容器
    height: '100%', // 适配父容器
    objectFit: 'cover', // 保持比例覆盖
    zIndex: 1,
    filter: 'brightness(0.6)' // 稍微压暗背景，让文字和进度条更突出
  }
};