import { IProps } from './P_12_C_10_inside_Obj';



export function useControl(props: IProps, emit: (event: 'select' | 'showInfo', ...args: any[]) => void) {

  const handleClick = () => {

    if (props.itemData.isLocked) {

      emit('showInfo', { unlockCondition: props.itemData.unlockCondition });

    } else {

      emit('select', { avatarId: props.itemData.id });

    }

  };



  return {

    handleClick,

  };

}