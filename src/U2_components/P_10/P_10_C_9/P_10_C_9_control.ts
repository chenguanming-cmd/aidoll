// ============================================================================
// File: src/U2_components/P_10/P_10_C_9/P_10_C_9_control.ts
// ============================================================================
import { IProps, IEmits, Item } from './P_10_C_9_inside_Obj';
import { getCharacterCollectionItems } from './P_10_C_9_U10_service';
import { onMounted } from 'vue';

export function useControl(props: IProps, emit: IEmits) {

  const handleItemClick = (item: Item) => {
    emit('itemClick', {
      itemId: item.id,
      itemData: item,
    });
  };

  onMounted(() => {
    // This could be used to trigger an initial data fetch
    // if the component were responsible for it.
    // For example: getCharacterCollectionItems();
  });

  return {
    handleItemClick,
  };
}