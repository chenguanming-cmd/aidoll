import { computed, ref, CSSProperties } from 'vue';

import { IProps } from './P_8_C_13_inside_Obj';



type EmitFunction = (event: 'error', e: Event) => void;



export function useAvatar(props: IProps, emit: EmitFunction) {

  const hasError = ref(false);



  const imgSrc = computed(() => props.characterData.avatarUrl);

  const imgAlt = computed(() => props.characterData.name);

  const characterInitial = computed(() => props.characterData.name?.[0]?.toUpperCase());

  

  const handleError = (e: Event) => {

    hasError.value = true;

    emit('error', e);

  };



  const avatarClasses = computed(() => [

    'custom-avatar',

    props.shape ? `custom-avatar--${props.shape}` : 'custom-avatar--square',

  ]);



  const imageStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    objectFit: props.fit || 'cover',

    borderRadius: '13px', // Slightly smaller than container for border effect

  }));



  return {

    hasError,

    handleError,

    avatarClasses,

    imageStyle,

    imgSrc,

    imgAlt,

    characterInitial,

    icon: props.icon,

  };

}