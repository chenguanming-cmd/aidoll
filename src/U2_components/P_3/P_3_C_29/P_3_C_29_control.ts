import { computed } from 'vue';
import type { IProps, IEmits } from './P_3_C_29_inside_Obj';
import { useS3_5Store, useS104_UIStateStore } from '@/U4_stores/S_104';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { StoryInputDC } from '@/U9_domain/DC/StoryInputDC';

export function useControl(props: IProps, emit: IEmits) {
  const branchingStore = useS3_5Store();
  const snapshotStore = useStorySnapshotStore();
  const text = computed(() => props.text);
  const isDisabled = computed(() => props.disabled || props.loading);

  const handleSelect = () => {
    if (isDisabled.value) return;

    const uiStateStore = useS104_UIStateStore();
    const options = uiStateStore.branchChoice.options || [];
    const idx = options.findIndex(o => o.lineId === props.choiceCode);

    StoryInputDC.dc_story_choose(idx >= 0 ? idx : 0, props.choiceCode, props.requiredAttr || 0);

    emit('select', { branchId: props.branchId });
  };

  return { text, isDisabled, handleSelect };
}