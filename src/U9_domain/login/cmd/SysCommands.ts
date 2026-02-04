import { AuthWasmAdapter } from '../dc/AuthWasmAdapter';

export interface InitAppCommand {
    dpi: number;
}

/**
 * System Domain Commands
 */
export class SysCommands {
    /**
     * 初始化应用
     * @param cmd 初始化命令
     */
    static async initApp(cmd: InitAppCommand): Promise<void> {
        console.log('[SysCommands] Initializing app with DPI:', cmd.dpi);
        const adapter = AuthWasmAdapter.getInstance();

        // 确保 WASM 模块已加载并实例化
        if (!adapter.isInitialized()) {
            await adapter.init();
        }

        // 调用 WASM 状态机初始化
        adapter.initApp(cmd.dpi);
    }
}
