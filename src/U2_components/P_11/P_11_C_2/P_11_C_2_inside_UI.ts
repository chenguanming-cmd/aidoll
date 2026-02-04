import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_11_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    // [修正] 移除 absolute 定位，使其遵循父组件 P_11_C_1 的 Flex 布局流
    position: 'relative', 
    
    // [修正] 移除固定的 left/top，由父组件 gap 控制间距
    // left: '33px', 
    // top: '38px',

    // [保留] 保持原有尺寸设计
    width: '50px',
    height: '50px',

    // [新增] 实现“无数据时的黑色圆形兜底样式”
    borderRadius: '50%',       // 圆形
    backgroundColor: '#000000', // 黑色兜底背景（当图片不存在时显示此颜色）
    
    // [新增] 确保内容布局居中且图片不溢出
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',        // 确保图片裁剪为圆形
    flexShrink: 0,             // 防止在 Flex 容器中变形
    cursor: 'pointer',         // 保持交互手势
    zIndex: 2,
  });

  return { componentStyle };
}