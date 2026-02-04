import { computed, type ComputedRef, type CSSProperties } from 'vue';

type ProgressColor = { color: string; percentage: number };
type ProgressFn = (percentage: number) => string;

interface ProgressProps {
  percentage: number;
  color?: string | ProgressColor[] | ProgressFn;
}

export function useProgress(props: ComputedRef<ProgressProps>) {
  const isFunction = (val: unknown): val is Function => typeof val === 'function';
  const isString = (val: unknown): val is string => typeof val === 'string';

  const getCurrentColor = (percentage: number): string => {
    const { color } = props.value;
    if (isFunction(color)) {
      return color(percentage);
    }
    if (isString(color)) {
      return color;
    }
    if (Array.isArray(color)) {
      const getColors = (colorArr: ProgressColor[]) => {
        const span = 100 / colorArr.length;
        const seriesColors = colorArr.map((seriesColor, index) => {
          if (isString(seriesColor)) {
            return {
              color: seriesColor,
              percentage: (index + 1) * span,
            };
          }
          return seriesColor;
        });
        return seriesColors.sort((a, b) => a.percentage - b.percentage);
      };

      const colors = getColors(color);
      for (const c of colors) {
        if (c.percentage > percentage) return c.color;
      }
      return colors[colors.length - 1]?.color || '';
    }
    return '';
  };

  const barStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {
      width: `${props.value.percentage}%`,
      height: '100%',
    };
    const color = getCurrentColor(props.value.percentage);
    
    if (color && color.includes('gradient')) {
      style.background = color;
    } else if (color) {
      style.backgroundColor = color;
    }
    return style;
  });

  return {
    barStyle,
  };
}