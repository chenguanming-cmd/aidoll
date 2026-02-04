import { computed, Ref } from 'vue';

interface StatisticOptions {
  precision?: number;
  groupSeparator?: string;
  formatter?: (value: number) => string;
}

export function useStatistic(value: Ref<number>, options: StatisticOptions = {}) {
  const displayValue = computed(() => {
    const {
      precision = 0,
      groupSeparator = ',',
      formatter,
    } = options;
    const val = value.value;

    if (formatter) {
      return formatter(val);
    }

    if (typeof val !== 'number' || Number.isNaN(val)) {
      return '';
    }

    let [integer, decimal = ''] = String(val).split('.');
    decimal = decimal
      .padEnd(precision, '0')
      .slice(0, precision > 0 ? precision : 0);
      
    integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator);

    return [integer, decimal].join(decimal ? '.' : '');
  });

  return {
    displayValue,
  };
}