import { computed } from 'vue';
import { IProps } from './P_13_C_4_inside_Obj';

export function useFormattedDate(props: IProps) {
  // FID_P13_C4_002
  const formattedDate = computed(() => {
    // B-274: 无数据显示 Date
    if (!props.date) return 'Date';
    try {
      return props.date.split('T')[0];
    } catch (e) {
      return props.date;
    }
  });
  return { formattedDate };
}