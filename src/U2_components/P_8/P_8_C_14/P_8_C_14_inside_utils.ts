import { computed, CSSProperties } from 'vue';
import type { IProps } from './P_8_C_14_inside_Obj';

// 此函数负责处理头像列表本身的布局样式
export function useLibraryComponent(props: IProps) {
  const characterListStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      display: 'flex',
      flexWrap: 'wrap', // 允许换行，形成网格
      gap: '16px 20px', // 垂直和水平间距
      padding: '0 8px', // 左右内边距
    };

    if (props.direction === 'vertical') {
      style.flexDirection = 'column';
      style.flexWrap = 'nowrap';
    } else {
      style.flexDirection = 'row';
    }

    return style;
  });

  return {
    characterListStyle
  };
}