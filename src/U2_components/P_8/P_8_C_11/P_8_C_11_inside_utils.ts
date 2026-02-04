import { ref, computed, onMounted, onUnmounted, CSSProperties } from 'vue';

import { IProps, ScrollPayload } from './P_8_C_11_inside_Obj';



type EmitFunction = (event: 'scroll' | 'end-reached', ...args: any[]) => void;



export function useScrollbar(props: IProps, emit: EmitFunction) {

  const wrapRef = ref<HTMLDivElement>();



  const tag = computed(() => props.tag || 'div');

  const native = computed(() => props.native || false);



  const wrapStyle = computed((): CSSProperties => ({

    height: typeof props.height === 'number' ? `${props.height}px` : props.height,

    maxHeight: typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight,

  }));



  const handleScroll = () => {

    if (wrapRef.value) {

      const payload: ScrollPayload = {

        scrollTop: wrapRef.value.scrollTop,

        scrollLeft: wrapRef.value.scrollLeft,

      };

      emit('scroll', payload);

    }

  };



  const scrollTo = (options: ScrollToOptions | { x: number, y: number }) => {

    if (wrapRef.value) {

      if(typeof options === 'object' && 'x' in options){

         wrapRef.value.scrollTo(options.x, options.y);

      } else {

         wrapRef.value.scrollTo(options as ScrollToOptions);

      }

    }

  };

  

  const setScrollTop = (scrollTop: number) => {

    if (wrapRef.value) wrapRef.value.scrollTop = scrollTop;

  };

  

  const setScrollLeft = (scrollLeft: number) => {

    if (wrapRef.value) wrapRef.value.scrollLeft = scrollLeft;

  };



  const update = () => {

    // In a real implementation with custom bars, this would trigger a size update.

  };



  return {

    wrapRef,

    tag,

    native,

    wrapStyle,

    handleScroll,

    scrollTo,

    setScrollTop,

    setScrollLeft,

    update

  };

}