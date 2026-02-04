// P_1_C_27_control.ts
import { computed, onMounted } from 'vue';
import { P_1_C_27_Props, P_1_C_27_Emits } from './P_1_C_27_inside_Obj';
import { useCharacterStore } from './P_1_C_27_U4_store';

export function useControl(props: typeof P_1_C_27_Props, emit: typeof P_1_C_27_Emits) {
  const { actions } = useCharacterStore();

  onMounted(() => {
    // Behavior B-024: ON LOAD, check for unlocked characters.
    // The actual data fetching should be managed by a higher-level component
    // or a global store initialization process.
    // This component receives the data via props.
    if (!props.characters || props.characters.length === 0) {
        // Optionally fetch if the list is empty, though parent control is better.
        // actions.getCharacterList();
    }
  });

  // Behavior B-024: IF unlocked characters exist, THEN render list...
  // ELSE, display empty text.
  const hasCharacters = computed(() => props.characters && props.characters.length > 0);

  const handleSelectCharacter = (characterId: string) => {
    emit('select-character', { characterId });
  };

  const handleViewAllClick = () => {
    emit('view-all-click');
  };

  return {
    hasCharacters,
    handleSelectCharacter,
    handleViewAllClick,
  };
}