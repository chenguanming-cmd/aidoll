import { computed, watchEffect } from 'vue';
import { IProps } from './P_6_C_14_inside_Obj';

export function useControl(props: IProps, emit: any) {
  const contentType = computed(() => props.message.contentType);
  const content = computed(() => props.message.content);

  watchEffect(() => {
    console.log('[P_6_C_14] render user bubble:', {
      type: contentType.value,
      content: content.value
    });
  });

  return { contentType, content };
}
