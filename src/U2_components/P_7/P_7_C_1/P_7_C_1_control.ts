import { ref, onMounted, onBeforeUnmount, watch } from 'vue';

import { IProps, ScrollToOptions } from './P_7_C_1_inside_Obj';

import { useScrollbarState } from './P_7_C_1_inside_State';



type EmitFunction = (event: 'scroll' | 'end-reached', payload?: any) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const containerRef = ref<HTMLDivElement>();

  const wrapRef = ref<HTMLDivElement>();

  const contentRef = ref<HTMLElement>();

  

  const { thumbHeight, thumbTop, setThumbState } = useScrollbarState();

  

  let resizeObserver: ResizeObserver | null = null;

  

  const update = () => {

    if (!wrapRef.value) return;

    const scrollHeight = wrapRef.value.scrollHeight;

    const clientHeight = wrapRef.value.clientHeight;

    const newThumbHeight = (clientHeight / scrollHeight) * 100;

    setThumbState({ height: newThumbHeight });

  };



  const handleScroll = () => {

    if (!wrapRef.value) return;

    const scrollHeight = wrapRef.value.scrollHeight;

    const scrollTop = wrapRef.value.scrollTop;

    const clientHeight = wrapRef.value.clientHeight;



    const newThumbTop = (scrollTop / scrollHeight) * 100;

    setThumbState({ top: newThumbTop });



    emit('scroll', { scrollTop, scrollLeft: wrapRef.value.scrollLeft });



    if (scrollTop === 0) {

      emit('end-reached', 'top');

    }

    if (scrollTop + clientHeight >= scrollHeight - 1) {

      emit('end-reached', 'bottom');

    }

  };



  const handleThumbMouseDown = (e: MouseEvent) => {

    e.preventDefault();

    const startY = e.clientY;

    const startScrollTop = wrapRef.value?.scrollTop || 0;



    const handleMouseMove = (moveEvent: MouseEvent) => {

      if (!wrapRef.value) return;

      const deltaY = moveEvent.clientY - startY;

      const scrollHeight = wrapRef.value.scrollHeight;

      const clientHeight = wrapRef.value.clientHeight;

      const maxScrollTop = scrollHeight - clientHeight;

      const scrollDelta = (deltaY / clientHeight) * scrollHeight;

      wrapRef.value.scrollTop = Math.min(maxScrollTop, Math.max(0, startScrollTop + scrollDelta));

    };



    const handleMouseUp = () => {

      document.removeEventListener('mousemove', handleMouseMove);

      document.removeEventListener('mouseup', handleMouseUp);

    };



    document.addEventListener('mousemove', handleMouseMove);

    document.addEventListener('mouseup', handleMouseUp);

  };



  const scrollTo = (options: number | ScrollToOptions, y?: number) => {

    if (typeof options === 'object') {

      wrapRef.value?.scrollTo(options);

    } else if (wrapRef.value) {

      wrapRef.value.scrollTo(options, y as number);

    }

  };



  const setScrollTop = (scrollTop: number) => {

    if (wrapRef.value) wrapRef.value.scrollTop = scrollTop;

  };



  const setScrollLeft = (scrollLeft: number) => {

    if (wrapRef.value) wrapRef.value.scrollLeft = scrollLeft;

  };

  

  onMounted(() => {

    if (contentRef.value && !props.noresize) {

        resizeObserver = new ResizeObserver(update);

        resizeObserver.observe(contentRef.value);

        update();

    }

  });



  onBeforeUnmount(() => {

    resizeObserver?.disconnect();

  });



  watch(() => props.noresize, (value) => {

    if (value) {

        resizeObserver?.disconnect();

    } else if(contentRef.value) {

        resizeObserver?.observe(contentRef.value);

    }

  });



  return { 

    containerRef,

    wrapRef,

    contentRef,

    thumbHeight,

    thumbTop,

    handleScroll,

    handleThumbMouseDown,

    scrollTo,

    setScrollTop,

    setScrollLeft,

    update

  };

}