import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_4_inside_Obj';



export function useStatistic(props: IProps) {

  const numericAffinityLevel = computed(() => {

    const level = Number(props.affinityLevel);

    return isNaN(level) ? 0 : level;

  });



  const statisticValueStyle = computed((): CSSProperties => {

    return {

      lineHeight: '23px',

      color: 'rgba(251,95,202,1)',

      fontSize: '16px',

      textAlign: 'left',

      fontFamily: 'PingFangSC-regular',

    };

  });



  return {

    numericAffinityLevel,

    statisticValueStyle,

  };

}