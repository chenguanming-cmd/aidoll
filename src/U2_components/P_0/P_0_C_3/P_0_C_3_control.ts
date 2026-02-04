import { IEmits } from './P_0_C_3_inside_Obj';



export function useControl(emit: IEmits) {

    const handleInput = (event: any) => {

        // uni-app 框架使用 event.detail.value
        let value = event.detail?.value ?? '';

        // 仅允许输入数字（包括 + 号用于国际区号）
        value = value.replace(/[^\d+]/g, '');

        emit('update:modelValue', value);

    };



    return {

        handleInput,

    };

}
