import { ref, onMounted, onUnmounted, watch, toRefs } from 'vue';

import { IProps } from './P_7_C_7_inside_Obj';



type EmitFunction = (event: 'change', current: number, prev: number) => void;



export function useCarousel(props: IProps, emit: EmitFunction) {

  const { items, initialIndex = 0, autoplay = false, interval = 3000 } = toRefs(props);

  const activeIndex = ref(initialIndex.value);

  let timer: ReturnType<typeof setInterval> | null = null;



  const setActiveItem = (index: number) => {

    const oldIndex = activeIndex.value;

    if (index < 0) {

      activeIndex.value = items.value.length - 1;

    } else if (index >= items.value.length) {

      activeIndex.value = 0;

    } else {

      activeIndex.value = index;

    }

    if (oldIndex !== activeIndex.value) {

      emit('change', activeIndex.value, oldIndex);

    }

  };



  const next = () => {

    setActiveItem(activeIndex.value + 1);

  };



  const prev = () => {

    setActiveItem(activeIndex.value - 1);

  };



  const startTimer = () => {

    if (!autoplay.value || timer) return;

    timer = setInterval(() => {

      next();

    }, interval.value);

  };



  const stopTimer = () => {

    if (timer) {

      clearInterval(timer);

      timer = null;

    }

  };



  onMounted(startTimer);

  onUnmounted(stopTimer);



  watch(autoplay, (newVal) => {

    if (newVal) {

      startTimer();

    } else {

      stopTimer();

    }

  });

  

  watch(initialIndex, (newVal) => {

      setActiveItem(newVal);

  });



  return {

    activeIndex,

    arrow: props.arrow ?? 'hover',

    indicatorPosition: props.indicatorPosition ?? '',

    setActiveItem,

    next,

    prev,

  };

}