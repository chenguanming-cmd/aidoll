import { computed, CSSProperties } from 'vue';

export type ProgressColor = { color: string; percentage: number };
export type ProgressFn = (percentage: number) => string;

export interface IProgressProps {
  percentage: number;
  type?: 'line' | 'circle' | 'dashboard';
  strokeWidth?: number;
  textInside?: boolean;
  status?: 'success' | 'exception' | 'warning' | '';
  indeterminate?: boolean;
  duration?: number;
  color?: string | ProgressFn | ProgressColor[];
  width?: number;
  showText?: boolean;
  strokeLinecap?: 'butt' | 'round' | 'square';
  format?: (percentage: number) => string;
  striped?: boolean;
  stripedFlow?: boolean;
}

export function useProgress(props: IProgressProps) {
  const STATUS_COLOR_MAP: Record<string, string> = {
    success: '#13ce66',
    exception: '#ff4949',
    warning: '#e6a23c',
    default: '#20a0ff',
  };

  const getColors = (color: ProgressColor[]) => {
    const span = 100 / color.length;
    const seriesColors = color.map((seriesColor, index) => {
      if (typeof seriesColor === 'string') {
        return {
          color: seriesColor,
          percentage: (index + 1) * span,
        };
      }
      return seriesColor;
    });
    return seriesColors.sort((a, b) => a.percentage - b.percentage);
  };

  const getCurrentColor = (percentage: number) => {
    if (typeof props.color === 'function') {
      return props.color(percentage);
    }
    if (typeof props.color === 'string') {
      return props.color;
    }
    if (Array.isArray(props.color)) {
        const colors = getColors(props.color);
        for (const color of colors) {
          if (color.percentage > percentage) return color.color;
        }
        return colors[colors.length - 1]?.color || '';
    }
    return '';
  };

  const barStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {
      width: `${props.percentage}%`,
      animationDuration: `${props.duration || 3}s`,
    };
    const color = getCurrentColor(props.percentage);
    if (color) {
        if (color.includes('gradient')) {
            style.background = color;
        } else {
            style.backgroundColor = color;
        }
    } else if (props.status && STATUS_COLOR_MAP[props.status]) {
        style.backgroundColor = STATUS_COLOR_MAP[props.status];
    }
    return style;
  });

  const content = computed(() => {
    if (props.format) {
      return props.format(props.percentage);
    }
    return `${props.percentage}%`;
  });

  return {
    barStyle,
    content,
  };
}