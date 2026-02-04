import { reactive, CSSProperties } from 'vue';

/**
 * 组件的布局样式
 * 使用 reactive 以便未来可能需要的动态修改
 */
export const layoutStyle: CSSProperties = reactive({
  position: 'absolute',
  left: '330px',
  top: '830px',
  width: '90px',
  height: '50px',
  zIndex: 5,
});