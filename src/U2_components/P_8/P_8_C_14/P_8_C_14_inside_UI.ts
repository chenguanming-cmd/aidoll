import { computed, CSSProperties } from 'vue';
import type { IProps } from './P_8_C_14_inside_Obj';

export function useComponentStyles(props: IProps) {
  // "未解锁"区域的整体容器样式
  // 使用flexbox垂直排列标题图标和下方的头像网格
  const containerStyle = computed((): CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px', // 标题和网格之间的间距
  }));

  // "Locked"标题图标 (P_8_E_13.png) 的样式
  const titleIconStyle = computed((): CSSProperties => ({
    width: '90px',
    height: '25px',
    marginLeft: '8px', // 左边距与下方网格对齐
  }));

  return {
    containerStyle,
    titleIconStyle,
  };
}