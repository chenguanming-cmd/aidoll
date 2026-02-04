import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_13_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      position: 'absolute',

      left: '12px',

      top: '600px',

      width: '66px',

      height: '64px',

      borderRadius: '15px',

      backgroundColor: 'rgba(229,229,229,1)',

      zIndex: 1,

      cursor: 'pointer',

      border: '2px solid transparent', // Base border

      transition: 'border-color 0.3s',

      boxSizing: 'border-box'

    };



    if (props.isSelected) {

      style.borderColor = 'rgba(251,95,202,1)'; // Highlight color for selected

    }

    

    return style;

  });



  return { containerStyle };

}