import { computed } from 'vue';
import { IProps } from './P_6_C_13_inside_Obj';

export function useControl(props: IProps, emit: any) {
  const contentType = computed(() => props.message.contentType);
  const content = computed(() => props.message.content);

  return {
    contentType,
    content,
  };
}