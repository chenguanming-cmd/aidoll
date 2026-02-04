import { IProps, ClickPayload } from './P_8_C_13_inside_Obj';



type EmitFunction = (event: 'click', payload: ClickPayload) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const handleClick = () => {

    emit('click', {

      characterId: props.characterData.id,

      characterData: props.characterData,

    });

  };



  return {

    handleClick,

  };

}