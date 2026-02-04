import { reactive, CSSProperties } from 'vue'
import { IProps } from './P_7_C_6_inside_Obj';

export function useComponentStyles(props: IProps) {
  // **重构**: 移除绝对定位，让容器填充父级给定的空间
  const containerStyle = reactive<CSSProperties>({
    width: '200px',
    height: '100%',
    overflowY: 'auto', // 需求: 内容超出时可垂直滚动
    overflowX: 'hidden',
  });

  const gridStyle = reactive<CSSProperties>({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    // **修改**: 间距根据需求 '垂直间距为18px, 水平间距为15px' 进行调整
    gap: '15px 10px',
    padding: '10px',
  });
  return { containerStyle, gridStyle };
}