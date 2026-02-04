import { defineComponent, h, computed } from 'vue';
import type { PropType, CSSProperties } from 'vue';

// --- Self-Contained Props Interface ---
// Defines the component's props without external dependencies.
interface IProgressProps {
  percentage: number;
  strokeWidth: number;
  textInside: boolean;
  status?: 'success' | 'exception' | 'warning';
  color?: string | ((percentage: number) => string) | Array<{ color: string; percentage: number }>;
  showText: boolean;
  type: 'line' | 'circle' | 'dashboard';
  width: number;
  format: (percentage: number) => string;
}

export default defineComponent({
  name: 'Progress',
  props: {
    percentage: {
      type: Number,
      default: 0,
      validator: (val: number) => val >= 0 && val <= 100,
    },
    type: {
      type: String as PropType<'line' | 'circle' | 'dashboard'>,
      default: 'line',
    },
    strokeWidth: {
      type: Number,
      default: 6,
    },
    textInside: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String as PropType<'success' | 'exception' | 'warning'>,
    },
    color: {
      type: [String, Function, Array] as PropType<string | ((percentage: number) => string) | Array<{ color: string; percentage: number }>>,
      default: '',
    },
    width: {
        type: Number,
        default: 126
    },
    showText: {
        type: Boolean,
        default: true
    },
    format: {
        type: Function as PropType<(percentage: number) => string>,
        default: (percentage: number) => `${percentage}%`,
    }
  },
  setup(props: IProgressProps) {

    const statusColor = {
        success: '#13ce66',
        exception: '#ff4949',
        warning: '#e6a23c',
    };

    const getCurrentColor = (percentage: number) => {
        if (typeof props.color === 'function') {
            return props.color(percentage);
        } else if (typeof props.color === 'string' && props.color !== '') {
            return props.color;
        } else if (Array.isArray(props.color)) {
            const sortedColors = [...props.color].sort((a, b) => a.percentage - b.percentage);
            for (const colorStop of sortedColors) {
                if (colorStop.percentage > percentage) {
                    return colorStop.color;
                }
            }
            return sortedColors[sortedColors.length - 1]?.color;
        } else {
            return props.status ? statusColor[props.status] : '#409eff'; // Default color
        }
    };
    
    // --- Line Progress Rendering ---
    const renderLineProgress = () => {
      const innerBarStyle: CSSProperties = {
        width: `${props.percentage}%`,
        backgroundColor: getCurrentColor(props.percentage),
        height: '100%',
        borderRadius: '100px',
        lineHeight: `${props.strokeWidth}px`,
        color: '#fff',
        fontSize: '12px',
        textAlign: 'center',
      };

      const outerBarStyle: CSSProperties = {
        height: `${props.strokeWidth}px`,
        borderRadius: '100px',
        backgroundColor: '#1E1E1E', 
        overflow: 'hidden',
        position: 'relative',
        verticalAlign: 'middle',
      };

      const progressText = props.showText ? h('div', {
        style: {
          fontSize: '14px',
          color: '#606266',
          display: 'inline-block',
          verticalAlign: 'middle',
          marginLeft: '10px',
          lineHeight: '1',
        }
      }, props.format(props.percentage)) : null;

      return h('div', { style: { width: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center' } }, [
          h('div', { style: { flexGrow: 1 } }, [
            h('div', { style: outerBarStyle }, [
              h('div', { style: innerBarStyle }, [
                  props.textInside && props.showText ? props.format(props.percentage) : ''
              ])
            ]),
          ]),
          !props.textInside && progressText
      ]);
    };
    
    // Fallback for circle type, as it's not used but was in the original code.
    const renderCircleProgress = () => h('div', {}, 'Circle progress not implemented');

    return () => {
        if (props.type === 'line') {
            return renderLineProgress();
        }
        // As per your usage, only 'line' type is needed.
        // You can implement other types here if required.
        return renderCircleProgress();
    };
  }
});
