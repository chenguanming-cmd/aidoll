import { computed, CSSProperties } from 'vue';

const isString = (val: unknown): val is string => typeof val === 'string';
const isNumber = (val: unknown): val is number => typeof val === 'number';
const addUnit = (val?: string | number) => {
  if (val == null) return '';
  return isString(val) ? val : `${val}px`;
};

export function useAvatar(props: any) {
  const ns = {
    b: () => 'el-avatar',
    m: (modifier: string) => `el-avatar--${modifier}`,
    cssVarBlock: (vars: Record<string, string>) => vars,
  };

  const avatarClass = computed(() => {
    const { size, icon, shape } = props;
    const classList = [ns.b()];
    if (isString(size)) classList.push(ns.m(size));
    if (icon) classList.push(ns.m('icon'));
    if (shape) classList.push(ns.m(shape));
    return classList.join(' ');
  });

  const sizeStyle = computed(() => {
    const { size } = props;
    return isNumber(size)
      ? (ns.cssVarBlock({
          '--el-avatar-size': addUnit(size) || '',
        }) as CSSProperties)
      : undefined;
  });

  const fitStyle = computed<CSSProperties>(() => ({
    objectFit: props.fit,
  }));

  return {
    avatarClass,
    sizeStyle,
    fitStyle,
  };
}