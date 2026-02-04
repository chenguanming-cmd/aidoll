import { computed, CSSProperties } from 'vue';

export type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | '';
export type TextSize = 'large' | 'default' | 'small';

export interface ITextProps {
  type?: TextType;
  size?: TextSize;
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}

export function useText(props: ITextProps) {
  const textStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {};
    if (props.lineClamp) {
      style.display = '-webkit-box';
      style.webkitBoxOrient = 'vertical';
      style.webkitLineClamp = props.lineClamp;
      style.overflow = 'hidden';
      style.textOverflow = 'ellipsis';
    }
    if (props.truncated) {
        style.overflow = 'hidden';
        style.textOverflow = 'ellipsis';
        style.whiteSpace = 'nowrap';
    }
    return style;
  });

  const tag = computed(() => props.tag || 'span');

  return {
    textStyle,
    tag,
  };
}