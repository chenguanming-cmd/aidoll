import { reactive, CSSProperties, computed } from 'vue';
import { IProps } from './P_3_C_43_inside_Obj';

export function useComponentStyles(props: IProps) {
  
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    // 定位逻辑：P_3_C_19 (章节名) 在 left:0, top:79px, width:88px
    // 我们将其放在章节名右侧，间隔约 20px
    left: props.leftOffset || '205px', 
    top: props.topOffset || '845px', // 微调垂直对齐，保持视觉中心一致
    
    minWidth: '120px',
    height: '24px', // 高度适中
    padding: '0 0px',
    
    // 视觉风格：紫色半透明背景
    backgroundColor: 'rgba(128, 0, 128, 0.85)', 
    borderRadius: '8px', // 圆角矩形
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)', // 增加阴影提升层次
    
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    // 极高的层级，防止被 content-wrapper 内的其他元素遮挡
    zIndex: 99, 
    pointerEvents: 'none', // 允许点击穿透
  });

  const containerClasses = computed(() => {
    return ['p-3-c-43-toast-container'];
  });

  return { componentStyle, containerClasses };
}