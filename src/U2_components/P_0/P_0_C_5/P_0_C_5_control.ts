import { IProps, IEmits } from './P_0_C_5_inside_Obj';
import { useS0_1Store } from '../../../U4_stores/S_101/S_0_1';
import { P_0_C_5_Domain } from './P_0_C_5_U9_domain';

export function useControl(props: IProps, emit: IEmits) {
    const authStore = useS0_1Store();

    const initAuth = async () => {
        await P_0_C_5_Domain.initAuth();
    };

    const onInput = (val: string) => {
        emit('update:code', val);
    };

    const onSubmitClick = () => {
        console.log('[P_0_C_5] Start button clicked');

        // 增加 isLoggingIn 状态拦截，防止重复点击导致的 WASM 状态错误 (code 99)
        if (authStore.isLoginDisabled || authStore.isLoggingIn) {
            console.warn('[P_0_C_5] Login is disabled or already in progress.');
            return;
        }

        // 委托给 Domain 层处理登录请求
        P_0_C_5_Domain.requestLogin(authStore.phoneNumber, authStore.verificationCode);

        emit('submit', { code: props.code });
    };

    return {
        initAuth,
        onInput,
        onSubmitClick,
    };
}
