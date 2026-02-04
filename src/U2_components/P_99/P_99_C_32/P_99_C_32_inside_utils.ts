import { computed, Ref } from 'vue';

export interface IStatisticProps {
  value: Ref<number>;
  precision?: Ref<number>;
  groupSeparator?: Ref<string>;
  formatter?: Ref<(value: number) => string>;
}

export function useStatistic(props: IStatisticProps) {
  const displayValue = computed(() => {
    const rawValue = props.value?.value ?? 0; // 空值时用 0

    if (props.formatter?.value) {
      return props.formatter.value(rawValue);
    }

    if (rawValue >= 1000) {
      return `${Math.floor(rawValue / 1000)}k`;
    }

    let numStr = String(rawValue);

    if (props.precision?.value !== undefined) {
      numStr = rawValue.toFixed(props.precision.value);
    }
    
    const [integerPart, decimalPart] = numStr.split('.');

    const formattedInteger = integerPart.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      props.groupSeparator?.value ?? ''
    );

    return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
  });

  return {
    displayValue,
  };
}
