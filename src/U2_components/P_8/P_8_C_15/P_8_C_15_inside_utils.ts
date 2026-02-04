import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_15_inside_Obj';

import { state as componentState } from './P_8_C_15_inside_State';



// Logic for CL_4 Avatar library component

export function useAvatar(props: IProps, state: typeof componentState) {

  const imageSrc = computed(() => props.characterData?.src);

  const altText = computed(() => props.alt || props.characterData?.name || 'character avatar');



  const avatarImageStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      width: '100%',

      height: '100%',

      backgroundColor: 'rgba(229,229,229,1)',

      display: 'flex',

      alignItems: 'center',

      justifyContent: 'center',

    };



    // Ut_3: shape

    if (props.shape === 'circle') {

      style.borderRadius = '50%';

    } else {

      // Default to the shape from the YAML, which is a rounded square

      style.borderRadius = '15px';

    }



    // Ut_7: fit

    if (imageSrc.value) {

      style.objectFit = props.fit || 'cover';

    }

    

    // Ut_2: size (overwrites fixed size from UI if provided)

    if (typeof props.size === 'number' && props.size > 0) {

        style.width = `${props.size}px`;

        style.height = `${props.size}px`;

    }



    return style;

  });



  // Ut_8: error

  const handleImageError = () => {

    state.hasError = true;

  };



  return {

    imageSrc,

    altText,

    avatarImageStyle,

    handleImageError,

  };

}