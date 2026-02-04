import { computed, CSSProperties } from 'vue';

export interface ITextProps {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' | '';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}

export function useText(props: ITextProps) {
  const textStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {};
    if (props.lineClamp) {
      style.webkitLineClamp = props.lineClamp;
      style.display = '-webkit-box';
      style.webkitBoxOrient = 'vertical';
      style.overflow = 'hidden';
    }
    if (props.truncated) {
        style.overflow = 'hidden';
        style.textOverflow = 'ellipsis';
        style.whiteSpace = 'nowrap';
    }
    return style;
  });

  const textTag = computed(() => props.tag || 'span');

  return {
    textStyle,
    textTag,
  };
}