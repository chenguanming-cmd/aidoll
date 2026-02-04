import { computed } from 'vue';
import { IProps } from './P_99_C_4_inside_Obj';

export function useButton(props: IProps) {
  const isDisabled = computed(() => !!props.disabled);

  const tag = computed(() => props.tag || 'button');

  const buttonClasses = computed(() => {
    const classes: string[] = [];
    if (props.type) {
      classes.push(`btn-type--${props.type}`);
    }
    if (props.size) {
      classes.push(`btn-size--${props.size}`);
    }
    if (isDisabled.value) {
      classes.push('is-disabled');
    }
    return classes;
  });

  return { tag, buttonClasses, isDisabled };
}
