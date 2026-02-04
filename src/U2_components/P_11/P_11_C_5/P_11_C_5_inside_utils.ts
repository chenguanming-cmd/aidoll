import { computed } from 'vue';

import { IProps } from './P_11_C_5_inside_Obj';



export function useAssetType(props: IProps) {

  const isVideo = computed(() => {

    if (!props.src) {

      return false;

    }

    const videoExtensions = ['.mp4', '.webm', '.ogg'];

    const lowerCaseSrc = props.src.toLowerCase();

    return videoExtensions.some(ext => lowerCaseSrc.endsWith(ext));

  });



  return {

    isVideo,

  };

}