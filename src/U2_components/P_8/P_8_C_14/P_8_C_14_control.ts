import { IProps, Character } from './P_8_C_14_inside_Obj';

type Emit = (event: 'select', payload: { characterId: string | number; characterData: Character }) => void;

export function useControl(props: IProps, emit: Emit) {
  const handleSelect = (character: Character) => {
    // 这里可以增加逻辑，比如点击未解锁角色时弹出提示，而不是直接选择
    console.log("Clicked a locked character:", character.name);
    // emit('select', {
    //   characterId: character.id,
    //   characterData: character,
    // });
  };

  return {
    handleSelect,
  };
}