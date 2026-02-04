import { ref, computed, onMounted, onUnmounted, CSSProperties } from 'vue';

declare const uni: any;

export function useViewportScaler(designWidth: number, designHeight: number) {
  // 1. 初始化屏幕尺寸为 null
  const viewportWidth = ref<number | null>(null);
  const viewportHeight = ref<number | null>(null);

  onMounted(() => {
    const getViewportSize = (): { w: number; h: number } => {
      if (typeof window !== 'undefined') {
        const vv = (window as any).visualViewport as VisualViewport | undefined;
        if (vv && typeof vv.width === 'number' && typeof vv.height === 'number') {
          return { w: vv.width, h: vv.height };
        }
        return { w: window.innerWidth, h: window.innerHeight };
      }

      if (typeof uni !== 'undefined' && typeof uni.getSystemInfoSync === 'function') {
        const systemInfo = uni.getSystemInfoSync();
        return { w: systemInfo.windowWidth, h: systemInfo.windowHeight };
      }

      return { w: designWidth, h: designHeight };
    };

    const updateViewportSize = () => {
      try {
        const { w, h } = getViewportSize();
        viewportWidth.value = w;
        viewportHeight.value = h;
      } catch (e) {
        console.error("获取系统信息失败", e);
      }
    };

    updateViewportSize();

    // 监听窗口大小变化
    const handleResize = (res: any) => {
      if (res && res.size && typeof res.size.windowWidth === 'number' && typeof res.size.windowHeight === 'number') {
        viewportWidth.value = res.size.windowWidth;
        viewportHeight.value = res.size.windowHeight;
        return;
      }

      try {
        const { w, h } = getViewportSize();
        viewportWidth.value = w;
        viewportHeight.value = h;
      } catch {
        // ignore
      }
    };

    if (typeof uni !== 'undefined') {
      uni.onWindowResize(handleResize);
    } else {
      window.addEventListener('resize', handleResize);
    }

    if (typeof window !== 'undefined') {
      const vv = (window as any).visualViewport as VisualViewport | undefined;
      if (vv && typeof vv.addEventListener === 'function') {
        vv.addEventListener('resize', handleResize as any);
        vv.addEventListener('scroll', handleResize as any);
      }
    }

    // 3. 在组件卸载时移除监听器
    onUnmounted(() => {
      if (typeof uni !== 'undefined') {
        uni.offWindowResize(handleResize);
      } else {
        window.removeEventListener('resize', handleResize);
      }

      if (typeof window !== 'undefined') {
        const vv = (window as any).visualViewport as VisualViewport | undefined;
        if (vv && typeof vv.removeEventListener === 'function') {
          vv.removeEventListener('resize', handleResize as any);
          vv.removeEventListener('scroll', handleResize as any);
        }
      }
    });
  });

  // 4. 计算属性来生成样式
  const pageStyle = computed((): CSSProperties => {
    if (viewportWidth.value === null || viewportHeight.value === null) {
      return {
        width: `${designWidth}px`,
        height: `${designHeight}px`,
        visibility: 'hidden',
      };
    }
    const scaleX = viewportWidth.value / designWidth;
    const scaleY = viewportHeight.value / designHeight;
    const scale = Math.min(scaleX, scaleY);

    return {
      width: `${designWidth}px`,
      height: `${designHeight}px`,
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: `translate(-50%, -50%) scale(${scale})`,
      visibility: 'visible',
    };
  });

  return {
    pageStyle,
  };
}
