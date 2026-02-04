import { computed, CSSProperties } from 'vue';
import { IProps } from './P_16_C_1_inside_Obj';

export function useContainer(props: IProps) {
  // [FID_P16_C1_004]
  const containerStyle = computed((): CSSProperties => {
    return {
      position: 'absolute',
      top: '275px',
      left: '0px',
      width: '450px',
      height: '500px',
      padding: '20px',
      boxSizing: 'border-box',
      display: 'flex',
      justifyContent: 'center',
      flexDirection: props.direction === 'vertical' ? 'column' : 'row',
      flexWrap: 'wrap',
      gap: '15px',
    };
  });
  return { containerStyle };
}