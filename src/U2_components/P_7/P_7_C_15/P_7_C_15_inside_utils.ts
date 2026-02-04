import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_15_inside_Obj';

import { defaultImagePath } from './P_7_C_15_U6_assets';



export function useIcon(props: IProps) {

  const iconStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      // Color prop for an Icon library doesn't typically affect a GIF,

      // but is included for consistency with the library spec.

      // It could be used for a border or background if desired.

      style.color = props.color;

    }

    if (props.size) {

      const sizeStr = typeof props.size === 'number' ? `${props.size}px` : props.size;

      style.width = sizeStr;

      style.height = sizeStr;

    }

    return style;

  });



  return { iconStyle };

}



export function useImage(props: IProps) {

  const imageSrc = computed(() => props.src || defaultImagePath);

  return { imageSrc };

}