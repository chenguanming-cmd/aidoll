import { ref, onMounted, onUnmounted } from 'vue';
import { enterFullscreen, exitFullscreen, isFullscreen } from '@/U7_utils/fullscreen';

type Opts = {
  fullscreenTarget: string;
  lockOrientation?: 'portrait' | 'landscape';
  onEntered: () => void;
  onExited: () => void;
  onError: (err: unknown) => void;
};

export function useControl(opts: Opts) {
  const isFs = ref<boolean>(false);

  const update = () => {
    const active = !!(
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).msFullscreenElement
    );
    isFs.value = active;
  };

  const onChange = () => {
    update();
    if (isFs.value) opts.onEntered();
    else opts.onExited();
  };
  const onErr = (e: Event) => opts.onError(e);

  onMounted(() => {
    update();
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange as any);
    document.addEventListener('MSFullscreenChange', onChange as any);
    document.addEventListener('fullscreenerror', onErr);
    document.addEventListener('webkitfullscreenerror', onErr as any);
    document.addEventListener('MSFullscreenError', onErr as any);
  });

  onUnmounted(() => {
    document.removeEventListener('fullscreenchange', onChange);
    document.removeEventListener('webkitfullscreenchange', onChange as any);
    document.removeEventListener('MSFullscreenChange', onChange as any);
    document.removeEventListener('fullscreenerror', onErr);
    document.removeEventListener('webkitfullscreenerror', onErr as any);
    document.removeEventListener('MSFullscreenError', onErr as any);
  });

  async function enter() {
    await enterFullscreen({ target: opts.fullscreenTarget, lockOrientation: opts.lockOrientation });
    // iOS 回退不会触发 fullscreenchange，这里手动置为“伪全屏”
    if (!isFullscreen()) {
      isFs.value = true;
      opts.onEntered();
    }
  }

  async function exit() {
    try {
      await exitFullscreen();
    } finally {
      // 回退模式下手动退出
      isFs.value = false;
      opts.onExited();
    }
  }

  return { isFs, enter, exit };
}
