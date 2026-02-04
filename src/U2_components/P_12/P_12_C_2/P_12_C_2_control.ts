import { IProps } from './P_12_C_2_inside_Obj';



export function useControl(props: IProps, emit: (event: 'update:value' | 'blur', ...args: any[]) => void) {

  const handleInput = (event: Event) => {

    const target = event.target as HTMLInputElement;

    emit('update:value', target.value);

  };

  const handleBlur = () => {
    // 中文注解：触发 blur 事件，交给页面/Store 去做 dc_profile_edit 校验与保存
    emit('blur');
  };



  return {

    handleInput,
    handleBlur,

  };


}
