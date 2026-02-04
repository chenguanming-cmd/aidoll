import { computed, reactive, CSSProperties } from 'vue';

import { IProps } from './P_9_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {
  // **重构**: 定位和尺寸相对于父组件 P_9_C_5
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    zIndex: 1,
  });

  const imageStyle = computed((): CSSProperties => ({
    width: '100%',
    height: '100%',
    objectFit: props.fit || 'cover',
  }));

  return { containerStyle, imageStyle };
}