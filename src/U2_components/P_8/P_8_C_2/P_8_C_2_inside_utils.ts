// This file is intended for component-internal utility functions.

// In this case, the component acts as a wrapper for a library component,

// so most of the complex logic (like lazy loading, image preview)

// is assumed to be handled by the library component itself.

// Prop preparation and validation could be placed here if needed.



import { IProps } from './P_8_C_2_inside_Obj';



export function useImageUtils(props: IProps) {

  // Example utility: validate that initialIndex is within bounds

  const getValidInitialIndex = () => {

    if (props.previewSrcList && props.initialIndex) {

      if (props.initialIndex < 0 || props.initialIndex >= props.previewSrcList.length) {

        console.warn('initial-index is out of bounds. Defaulting to 0.');

        return 0;

      }

    }

    return props.initialIndex || 0;

  };



  return {

    getValidInitialIndex,

  };

}