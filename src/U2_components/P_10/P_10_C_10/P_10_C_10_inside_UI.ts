import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_10_C_10_inside_Obj';


export function useComponentStyles(props: IProps) {
  const cardStyle = reactive<CSSProperties>({
    // **新增**: 使其成为子组件绝对定位的参照物
    position: 'relative', 
    width: '150px',
    height: '220px',
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
    backgroundColor: '#000', // 新增默认黑色背景，防止图片加载失败时透明
    boxShadow: props.shadow === 'always' ? '0 2px 12px 0 rgba(0,0,0,0.1)' : 'none',
    transition: 'box-shadow 0.3s',
  });

  if (props.shadow === 'hover') {
    // hover效果建议在 <style> 标签中使用 :hover 伪类实现
  }

  return { cardStyle };
}