import { computed, CSSProperties } from 'vue';
import { IProps } from './P_7_C_11_inside_Obj';

export function useText(props: IProps) {
  const tag = computed(() => props.tag || 'div');
  const textStyle = computed((): CSSProperties => {
    const style: CSSProperties = {};
    if (props.lineClamp) {
      style.display = '-webkit-box';
      style.WebkitBoxOrient = 'vertical';
      style.WebkitLineClamp = props.lineClamp;
      style.overflow = 'hidden';
      style.textOverflow = 'ellipsis';
    }
    return style;
  });
  const textClasses = computed(() => {
    const classes = ['custom-text-container'];
    if (props.type) {
      classes.push(`text-type--${props.type}`);
    }
    if (props.size) {
      classes.push(`text-size--${props.size}`);
    }
    if (props.truncated) {
      classes.push('is-truncated');
    }
    return classes;
  });
  return { tag, textStyle, textClasses };
}

export function useImage(props: IProps) {
  // MODIFIED: Removed the default image path to allow the component to control the placeholder view.
  const imageSrc = computed(() => props.src);
  const imageAlt = computed(() => props.alt || '剧情封面');

  return { imageSrc, imageAlt };
}