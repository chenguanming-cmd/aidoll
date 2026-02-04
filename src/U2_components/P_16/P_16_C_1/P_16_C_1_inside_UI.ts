import { reactive, CSSProperties } from 'vue';



// The library component is a generic container. Specific layout properties

// are handled in inside_utils.ts based on props. This file can hold

// additional, static styles if needed.

export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    display: 'flex',

    width: '100%',

    boxSizing: 'border-box',

  });



  return { componentStyle };

}