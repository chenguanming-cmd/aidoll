// Auth WASM Adapter
// 管理 auth_engine.wasm 的加载、初始化 and 通信

// import '../../../static/auth_engine';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

const authWasmUrl = new URL('../../../static/auth_engine.wasm', import.meta.url).href;

/**
 * WASM 导出的函数接口
 */
interface AuthWasmExports {
    initApp(dpi: number): void;
    dc_auth_login(uid: bigint, tokenPtr: number): void;
    dc_auth_logout(): void;
    get_app_state(): number;
    get_app_error(): number;
    get_session_uid(): bigint;
    reset_fsm(): void;
    getStringId(): number;
    __new(size: number, id: number): number;
    __newString(str: string): number;
    __getString(ptr: number): string;
    __start?(): void;
    memory: WebAssembly.Memory;
}

/**
 * Auth WASM 适配器（单例）
 */
export class AuthWasmAdapter {
    private static instance: AuthWasmAdapter | null = null;
    private wasmModule: WebAssembly.Module | null = null;
    private wasmInstance: WebAssembly.Instance | null = null;
    private exports: AuthWasmExports | null = null;
    private memory: WebAssembly.Memory | null = null;
    private initPromise: Promise<void> | null = null;

    private constructor() { }

    /**
     * 获取单例实例
     */
    static getInstance(): AuthWasmAdapter {
        if (!AuthWasmAdapter.instance) {
            AuthWasmAdapter.instance = new AuthWasmAdapter();
        }
        return AuthWasmAdapter.instance;
    }

    /**
     * 初始化 WASM 模块
     */
    async init(): Promise<void> {
        if (this.initPromise) {
            return this.initPromise;
        }

        this.initPromise = this.doInit();
        return this.initPromise;
    }

    private async doInit(): Promise<void> {

        try {
            console.log('[AuthWasmAdapter] Loading auth_engine.wasm...');
            const response = await fetch(authWasmUrl);
            const buffer = await response.arrayBuffer();

            // 实例化 WASM 模块
            const result = await WebAssembly.instantiate(buffer, {
                env: {
                    abort: (msgPtr: number, filePtr: number, line: number, column: number) => {
                        const msg = this.readString(msgPtr) || 'Unknown error';
                        const file = this.readString(filePtr) || 'Unknown file';
                        console.error(`[WASM Abort] ${msg} at ${file}:${line}:${column}`);
                    },
                    // AssemblyScript 需要 console.log
                    'console.log': (textPtr: number) => {
                        const text = this.readString(textPtr) || '';
                        console.log(`[WASM] ${text}`);
                    },
                },
            });

            this.wasmModule = result.module;
            this.wasmInstance = result.instance;
            this.exports = result.instance.exports as unknown as AuthWasmExports;
            this.memory = this.exports.memory;

            console.log('[AuthWasmAdapter] WASM Exports:', Object.keys(this.exports));

            // 调用 __start 初始化 WASM 运行时
            if (this.exports.__start) {
                this.exports.__start();
                console.log('[AuthWasmAdapter] WASM runtime started');
            }

            console.log('[AuthWasmAdapter] Auth WASM module initialized');
        } catch (error) {
            console.error('[AuthWasmAdapter] Initialization failed:', error);
            this.initPromise = null; // 重置以允许重试
            throw error;
        }
    }

    /**
     * 分配字符串到 WASM 内存（UTF-16 编码）
     * @param str 要分配的字符串
     * @returns 指向 WASM 内存中字符串的指针
     */
    allocateString(str: string): number {
        const start = performance.now();
        if (!this.exports || !this.memory) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        // 如果 WASM 导出了 __newString，优先使用它
        if (this.exports.__newString) {
            return this.exports.__newString(str);
        }

        // 使用 __new 分配内存
        // 字符串长度 * 2 (UTF-16) + 4 字节头部
        const byteLength = str.length * 2;
        const stringId = this.exports.getStringId ? this.exports.getStringId() : 1;
        const ptr = this.exports.__new(byteLength, stringId);

        // 写入字符串数据
        const view = new Uint16Array(this.memory.buffer, ptr, str.length);
        for (let i = 0; i < str.length; i++) {
            view[i] = str.charCodeAt(i);
        }

        const duration = performance.now() - start;
        TelemetryReporter.report({ type: 'API', name: 'B', status: 'success', data: { duration, size: str.length } });
        return ptr;
    }

    /**
     * 从 WASM 内存读取字符串
     * @param ptr 指向 WASM 内存中字符串的指针
     * @returns 读取的字符串
     */
    readString(ptr: number): string | null {
        if (!this.memory || ptr === 0) {
            return null;
        }

        // 如果 WASM 导出了 __getString，优先使用它
        if (this.exports && this.exports.__getString) {
            return this.exports.__getString(ptr);
        }

        try {
            // Fallback: AssemblyScript 字符串在 ptr - 4 处存储字节长度
            const view = new DataView(this.memory.buffer);
            const byteLength = view.getUint32(ptr - 4, true); // 小端序
            const charLength = byteLength / 2;

            // console.log(`[AuthWasmAdapter] readString ptr=${ptr} byteLength=${byteLength}`);

            if (charLength <= 0 || charLength > 1024 * 64) {
                return "";
            }

            const uint16View = new Uint16Array(this.memory.buffer, ptr, charLength);
            return String.fromCharCode(...uint16View);
        } catch (error) {
            console.error('[AuthWasmAdapter] Failed to read string fallback:', error);
            return null;
        }
    }

    /**
     * 初始化应用
     * @param dpi 屏幕像素比
     */
    initApp(dpi: number): void {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }
        console.log(`[AuthWasmAdapter] Calling initApp with DPI: ${dpi}`);
        this.exports.initApp(dpi);
    }

    /**
     * 调用 WASM 登录函数
     * @param uid 用户 ID
     * @param token Token 字符串
     */
    login(uid: number, token: string): void {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        const start = performance.now();
        TelemetryReporter.report({ type: 'CMD', name: 'C', status: 'running' });

        const tokenPtr = this.allocateString(token);
        this.exports.dc_auth_login(BigInt(uid), tokenPtr);

        const duration = performance.now() - start;
        TelemetryReporter.report({ type: 'CMD', name: 'D', status: 'success', data: { duration } });
        console.log('[AuthWasmAdapter] dc_auth_login called');
    }

    /**
     * 调用 WASM 登出函数
     */
    logout(): void {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        this.exports.dc_auth_logout();
        console.log('[AuthWasmAdapter] dc_auth_logout called');
    }

    /**
     * 获取当前应用状态
     */
    getAppState(): number {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        return this.exports.get_app_state();
    }

    /**
     * 获取当前错误码
     */
    getAppError(): number {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        return this.exports.get_app_error();
    }

    /**
     * 获取 Session UID
     */
    getSessionUid(): bigint {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        return this.exports.get_session_uid();
    }

    /**
     * 重置状态机（测试用）
     */
    resetFSM(): void {
        if (!this.exports) {
            throw new Error('[AuthWasmAdapter] WASM not initialized');
        }

        this.exports.reset_fsm();
        console.log('[AuthWasmAdapter] FSM reset');
    }

    /**
     * 检查是否已初始化
     */
    isInitialized(): boolean {
        return this.exports !== null;
    }
}
