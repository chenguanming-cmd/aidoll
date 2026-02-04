import { ref, computed, onMounted, onUnmounted, nextTick, watch, type Ref, type CSSProperties } from 'vue';
import { IProps, IEmits } from './P_11_C_1_inside_Obj';

export function useScrollbar(props: IProps, emit: IEmits) {
  const containerRef: Ref<HTMLElement | null> = ref(null);
  const wrapRef: Ref<HTMLElement | null> = ref(null);
  const viewRef: Ref<HTMLElement | null> = ref(null);
  const thumbRef: Ref<HTMLElement | null> = ref(null);

  const thumbHeight = ref(0);
  const thumbTop = ref(0);
  const barVisible = ref(false);
  const showScrollbar = ref(false);

  let resizeObserver: ResizeObserver | null = null;

  const wrapStyle = computed(() => {
    const style: CSSProperties = {
      height: typeof props.height === 'number' ? `${props.height}px` : props.height,
      maxHeight: typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight,
      overflow: 'scroll',
      scrollbarWidth: 'none', // Firefox
    };
    // For Webkit-based browsers
    (style as any)['-ms-overflow-style'] = 'none'; // IE/Edge
    return style;
  });

  const scrollbarStyle = computed((): CSSProperties => ({
    position: 'absolute',
    right: '2px',
    top: '2px',
    bottom: '2px',
    width: '6px',
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: '3px',
    opacity: props.always || showScrollbar.value ? 1 : 0,
    transition: 'opacity 0.2s ease-in-out',
  }));

  const thumbStyle = computed((): CSSProperties => ({
    position: 'relative',
    // Change display to 'none' to hide the thumb
    display: 'none',
    width: '100%',
    height: `${thumbHeight.value}px`,
    top: `${thumbTop.value}px`,
    backgroundColor: 'rgba(128,128,128,0.5)',
    borderRadius: '3px',
    cursor: 'pointer',
  }));

  const update = () => {
    if (!wrapRef.value) return;
    const scrollHeight = wrapRef.value.scrollHeight;
    const clientHeight = wrapRef.value.clientHeight;
    barVisible.value = scrollHeight > clientHeight;
    thumbHeight.value = (clientHeight / scrollHeight) * clientHeight;
  };

  const handleScroll = () => {
    if (!wrapRef.value) return;
    const scrollTop = wrapRef.value.scrollTop;
    const scrollHeight = wrapRef.value.scrollHeight;
    const clientHeight = wrapRef.value.clientHeight;
    thumbTop.value = (scrollTop / scrollHeight) * clientHeight;
    emit('scroll', { scrollTop, scrollLeft: wrapRef.value.scrollLeft });
  };
  
  const handleTrackClick = (e: MouseEvent) => {
      if (!wrapRef.value || !thumbRef.value) return;
      const target = e.target as HTMLElement;
      if(target === thumbRef.value) return;
      
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const clickY = e.clientY - rect.top;
      const clientHeight = wrapRef.value.clientHeight;
      const targetScrollTop = (clickY / clientHeight) * wrapRef.value.scrollHeight - (clientHeight / 2);
      
      wrapRef.value.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
  }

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
  
  const setupResizeObserver = () => {
      if (props.noresize || !wrapRef.value || !viewRef.value) return;
      resizeObserver = new ResizeObserver(update);
      resizeObserver.observe(wrapRef.value);
      resizeObserver.observe(viewRef.value);
  }
  
  const destroyResizeObserver = () => {
      if(resizeObserver){
          resizeObserver.disconnect();
          resizeObserver = null;
      }
  }

  onMounted(() => {
    nextTick(() => {
        update();
        setupResizeObserver();
    });
  });

  onUnmounted(() => {
    destroyResizeObserver();
  });

  watch(() => [props.items, props.noresize], () => {
      destroyResizeObserver();
      nextTick(() => {
          update();
          setupResizeObserver();
      });
  });

  return {
    containerRef,
    wrapRef,
    viewRef,
    thumbRef,
    barVisible,
    showScrollbar,
    wrapStyle,
    scrollbarStyle,
    thumbStyle,
    handleScroll,
    handleTrackClick,
    handleThumbMouseDown,
  };
}