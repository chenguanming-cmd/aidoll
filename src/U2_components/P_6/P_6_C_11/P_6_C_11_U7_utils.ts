import { computed, CSSProperties } from 'vue';

// Based on CL_62.yaml
export type TextType = 'primary' | 'success' | 'info' | 'warning' | 'danger' | '';
export type TextSize = 'large' | 'default' | 'small' | '';

export interface ITextProps {
  type?: TextType; //
  size?: TextSize; //
  truncated?: boolean; //
  lineClamp?: string | number; //
  tag?: string; //
}

export function useText(props: ITextProps) {
  const tag = computed(() => props.tag || 'span');

  const textStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {};
    if (props.lineClamp) {
      style.display = '-webkit-box';
      style.webkitBoxOrient = 'vertical';
      style.webkitLineClamp = props.lineClamp;
      style.overflow = 'hidden';
    }
    if (props.truncated) {
        style.overflow = 'hidden';
        style.textOverflow = 'ellipsis';
        style.whiteSpace = 'nowrap';
    }
    return style;
  });

  return {
    tag,
    textStyle,
  };
}