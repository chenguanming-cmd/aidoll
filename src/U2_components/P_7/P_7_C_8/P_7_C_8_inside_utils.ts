import { ref, watch, onMounted, onUnmounted } from 'vue';

import { IProps } from './P_7_C_8_inside_Obj';



type EmitFunction = (event: 'load' | 'error' | 'switch' | 'close', ...args: any[]) => void;



export function useImage(props: IProps, emit: EmitFunction) {

  const isLoading = ref(true);

  const hasError = ref(false);

  const isPreviewVisible = ref(false);

  const previewIndex = ref(props.initialIndex || 0);

  const imageRef = ref<HTMLImageElement | null>(null);
  const actualSrc = ref<string>(props.lazy ? '' : (props.src || ''));
  let io: IntersectionObserver | null = null;



  const handleLoad = (e: Event) => {

    isLoading.value = false;

    hasError.value = false;

    emit('load', e);

  };



  const handleError = (e: Event) => {

    isLoading.value = false;

    hasError.value = true;

    emit('error', e);

  };

  

  const openPreview = () => {

    if (props.previewSrcList && props.previewSrcList.length > 0) {

      isPreviewVisible.value = true;

    }

  };

  

  const closePreview = () => {

    isPreviewVisible.value = false;

    emit('close');

  };



  const switchPreview = (step: number) => {

    if (!props.previewSrcList) return;

    const newIndex = previewIndex.value + step;

    const len = props.previewSrcList.length;

    previewIndex.value = (newIndex % len + len) % len; // Handles wrap around

    emit('switch', previewIndex.value);

  }



  watch(() => props.src, () => {

    isLoading.value = true;

    hasError.value = false;

    if (!props.lazy) {
      actualSrc.value = props.src || '';
    }

  });



  // A full lazy load implementation is complex and would use IntersectionObserver.

  // This is a placeholder for where that logic would be initiated.

  onMounted(() => {
    if (props.lazy) {
      try {
        io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              actualSrc.value = props.src || '';
              if (imageRef.value && io) io.unobserve(imageRef.value);
            }
          });
        }, { root: null, rootMargin: '0px', threshold: 0.1 });
        if (imageRef.value) io.observe(imageRef.value);
      } catch {}
    }
  });

  onUnmounted(() => {
    try {
      if (io && imageRef.value) io.unobserve(imageRef.value);
      io = null;
    } catch {}
  });



  return {

    isLoading,

    hasError,

    isPreviewVisible,

    previewIndex,

    imageRef,
    actualSrc,

    handleLoad,

    handleError,

    openPreview,

    closePreview,

    switchPreview

  };

}