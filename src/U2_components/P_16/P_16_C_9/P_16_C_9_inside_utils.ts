import { ref } from 'vue';



/**

 * Props interface for the Image component (CL_30).

 * Based on the libraryTemplate definition.

 */

export interface IImageProps {

  src: string;

  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}



/**

 * Events interface for the Image component (CL_30).

 */

export interface IImageEvents {

  onLoad?: (e: Event) => void;

  onError?: (e: Event) => void;

  onSwitch?: (index: number) => void;

  onClose?: () => void;

}



/**

 * Slots interface for the Image component (CL_30).

 */

export interface IImageSlots {

  placeholder?: any;

  error?: any;

}



/**

 * Exposed methods for the Image component (CL_30).

 */

export interface IImageExposed {

  showPreview: () => void;

}



/**

 * Composable function to manage Image component logic based on CL_30.

 */

export function useImage(props: IImageProps & IImageEvents) {

  const imageRef = ref<IImageExposed | null>(null);



  const handleLoad = (e: Event) => {

    props.onLoad?.(e);

  };



  const handleError = (e: Event) => {

    props.onError?.(e);

  };



  const handleSwitch = (index: number) => {

    props.onSwitch?.(index);

  };



  const handleClose = () => {

    props.onClose?.();

  };



  const showPreview = () => {

    imageRef.value?.showPreview();

  };



  return {

    imageRef,

    handleLoad,

    handleError,

    handleSwitch,

    handleClose,

    showPreview,

  };

}