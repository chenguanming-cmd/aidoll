import { IEmits } from './P_0_C_6_inside_Obj';



export function useControl(emit: IEmits) {

    const handleInput = (event: any) => {

        // uni-app 框架使用 event.detail.value
        let value = event.detail?.value ?? '';

        // 限制为6位数字
        value = value.replace(/\D/g, ''); // 移除所有非数字字符
        if (value.length > 6) {
            value = value.slice(0, 6); // 限制最多6位
        }

        emit('update:modelValue', value);

    };



    return {

        handleInput,

    };

}
