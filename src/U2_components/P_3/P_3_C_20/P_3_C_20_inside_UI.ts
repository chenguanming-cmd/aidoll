import { reactive } from 'vue';

export const layoutStyle = reactive({
  position: 'absolute',
  left: '10.5px',
  top: '880px',
  width: '419px',
  zIndex: 3,
  // height and color properties are removed as ElProgress handles them.
});