import { AuthSerializer } from '../../../U9_domain/login/dc/AuthSerializer';
import { AuthRenderer } from '../../../U9_domain/login/dc/AuthRenderer';
import { AuthService } from '../../../U9_domain/login/dbs/service/AuthService';
import { appNavigate } from '../../../U5_router/U5_router';
import { useS0_1Store } from '../../../U4_stores/S_101/S_0_1';

/**
 * P_0_C_5 Domain Layer Interface
 * Handles Auth module initialization and event publishing
 */
export class P_0_C_5_Domain {
    private static authStore = useS0_1Store();

    /**
     * Initialize Auth modules
     */
    static async initAuth(): Promise<void> {
        const store = useS0_1Store();

        // 初始化序列化器（自动订阅领域事件）
        await AuthSerializer.init();

        // 初始化渲染器并设置回调
        AuthRenderer.init({
            onLoggingStart: () => {
                store.isLoggingIn = true;
                store.loginError = '';
            },
            onLoginSuccess: (data) => {
                store.isLoggingIn = false;
                console.log('[P_0_C_5_Domain] Login Success:', data);
                appNavigate('P_1');
            },
            onLoginFailed: (data) => {
                store.isLoggingIn = false;
                store.loginError = data.reason || 'Login failed';
            }
        });
    }

    /**
     * Publish login request event via Domain Service
     */
    static requestLogin(phoneNumber: string, verificationCode: string): void {
        console.log('[P_0_C_5_Domain] Requesting login via AuthService...');
        // 委托给领域服务处理，内部会进行校验并发布命令
        AuthService.login(phoneNumber, verificationCode);
    }
}