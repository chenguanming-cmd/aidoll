import { ref, onMounted } from 'vue';
import { useCarouselEvents } from './P_1_C_25_inside_utils';
import { useCharactersStore } from '@/U4_stores/characters';
import { InteractInputDC } from '@/U9_domain/DC/InteractInputDC';

export function useControl(props: any, emit: any) {
  const { handleCarouselChange } = useCarouselEvents(props, emit);
  const charactersStore = useCharactersStore();
  const carouselRef = ref(null);

  // 初始化获取数据
  onMounted(() => {
      charactersStore.initCharacters();
  });

  // [FID_P1_C25_002]
  const onCarouselChange = (currentIndex: number, prevIndex: number) => {
    // 1. 处理本地事件（兼容旧代码）
    handleCarouselChange(currentIndex, prevIndex);
    
    // 2. [FID_P1_002] 将当前展示的角色写入 Global Store
    // 这样 P_1_C_11 (名字) 和 P_1_C_16 (分享) 就能同步更新
    // 注意：这里假设 store.characters 已经通过 initCharacters 加载完毕
    const currentItem = charactersStore.characters[currentIndex];
    if (currentItem) {
      charactersStore.setActiveCharacter(currentItem);
    }
  };

  const onInteract = (e: PointerEvent | TouchEvent) => {
    let clientX = 0;
    let clientY = 0;
    if ('touches' in e) {
      const t = e.touches[0];
      if (!t) return;
      clientX = t.clientX;
      clientY = t.clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const target = (e.currentTarget as HTMLElement | null) ?? null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const yRatio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const part = yRatio < 0.33 ? 0 : (yRatio < 0.66 ? 1 : 2);

    void InteractInputDC.dc_interact_touch(part, { clientX, clientY });
  };

  return {
    carouselRef,
    onCarouselChange,
    onInteract,
  };
}
