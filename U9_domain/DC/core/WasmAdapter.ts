import type { PreloadCommand } from '../command/PreloadCommand';
import { createMeta } from '../command/PreloadCommand';
import { getAllPacks } from './Registry';
import type { RuntimeContext } from '../types/RuntimeContext';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import preloadWasmUrl from '@/static/preload_engine.wasm?url';

export class WasmAdapter {
    private static instance: WasmAdapter;
    private wasmInstance: WebAssembly.Instance | null = null;
    private exports: any = null;
    private hasStringRuntime: boolean = false;
    private isInitialized: boolean = false;
    private initPromise: Promise<void> | null = null;

    private constructor() { }

    public static getInstance(): WasmAdapter {
        if (!WasmAdapter.instance) {
            WasmAdapter.instance = new WasmAdapter();
        }
        return WasmAdapter.instance;
    }

    public async init(): Promise<void> {
        if (this.isInitialized) return;
        if (this.initPromise) return this.initPromise;

        this.initPromise = (async () => {
            try {
                const response = await fetch(preloadWasmUrl);
                console.log(`[WasmAdapter] Fetching WASM from: ${response.url}`);
                const buffer = await response.arrayBuffer();
                console.log(`[WasmAdapter] WASM Buffer length: ${buffer.byteLength}`);
                let exports: any = null;
                const module = await WebAssembly.instantiate(buffer, {
                    env: {
                        abort: (msg: number, file: number, line: number, col: number) => {
                            const msgStr = exports ? this.readString(msg) : 'Unknown';
                            const fileStr = exports ? this.readString(file) : 'Unknown';
                            console.error(`[WasmAdapter] WASM aborted: ${msgStr} at ${fileStr}:${line}:${col}`);
                        }
                    }
                });

                this.wasmInstance = module.instance;
                exports = module.instance.exports;
                this.exports = exports;

                if (typeof this.exports.__start === 'function') {
                    this.exports.__start();
                }

                console.log('[WasmAdapter] WASM Exports:', Object.keys(this.exports));

                if (typeof this.exports.init === 'function') {
                    this.exports.init();
                    console.log('[WasmAdapter] WASM Engine initialized');
                }
                void TelemetryReporter.report({
                    type: 'LOG',
                    name: 'wasm_init',
                    status: 'success',
                    data: {
                        exports: this.exports ? Object.keys(this.exports).slice(0, 50) : [],
                    }
                });

                this.hasStringRuntime = typeof this.exports.__newString === 'function' && typeof this.exports.__getString === 'function';
                const canFallback = typeof this.exports.__new === 'function' && typeof this.exports.getStringId === 'function';

                if (this.hasStringRuntime || canFallback) {
                    this.syncData();
                } else {
                    console.error('[WasmAdapter] No string handling capability found (no runtime and no fallback)');
                }

                this.isInitialized = true;
            } catch (e) {
                console.error('[WasmAdapter] Failed to init WASM', e);
                void TelemetryReporter.report({
                    type: 'LOG',
                    name: 'wasm_init',
                    status: 'failure',
                    data: { error: String(e) }
                });
                this.isInitialized = false;
            } finally {
                this.initPromise = null;
            }
        })();

        return this.initPromise;
    }

    private syncData(): void {
        if (!this.exports) return;
        const packs = getAllPacks();
        console.log(`[WasmAdapter] Syncing ${packs.length} packs to WASM`);

        for (const p of packs) {
            const idPtr = this.allocateString(p.packId);
            const triggerPtr = this.allocateString(p.trigger);
            if (idPtr && triggerPtr && typeof this.exports.registerPack === 'function') {
                this.exports.registerPack(idPtr, triggerPtr);
            }
        }

        this.syncRoutes();
    }

    private async syncRoutes(): Promise<void> {
        if (!this.exports || typeof this.exports.registerRoute !== 'function') return;

        try {
            const { default: beatDispatchMap } = await import('@/U8_config/T03_BeatDispatchMap');
            console.log(`[WasmAdapter] Syncing ${Object.keys(beatDispatchMap).length} routes to WASM`);

            for (const [id, route] of Object.entries(beatDispatchMap)) {
                const idPtr = this.allocateString(id);
                const targetPtr = this.allocateString((route as any).target_script_id);
                const packPtr = this.allocateString((route as any).pack_id);

                if (idPtr && targetPtr && packPtr) {
                    this.exports.registerRoute(idPtr, targetPtr, packPtr);
                }
            }
        } catch (e) {
            console.warn('[WasmAdapter] Failed to sync routes', e);
        }
    }

    private allocateString(str: string): number {
        if (this.hasStringRuntime && this.exports.__newString) {
            return this.exports.__newString(str);
        }

        // Fallback: 手动分配并写入 UTF-16 字符串
        if (this.exports.__new && typeof this.exports.getStringId === 'function') {
            const stringId = this.exports.getStringId();
            const ptr = this.exports.__new(str.length << 1, stringId);
            const view = new Uint16Array(this.exports.memory.buffer, ptr, str.length);
            for (let i = 0; i < str.length; i++) {
                view[i] = str.charCodeAt(i);
            }
            return ptr;
        }
        return 0;
    }

    private readString(ptr: number): string {
        if (this.hasStringRuntime && this.exports.__getString && ptr) {
            return this.exports.__getString(ptr);
        }

        // Fallback: 手动读取 UTF-16 字符串
        if (ptr && this.exports.memory) {
            const view = new DataView(this.exports.memory.buffer);
            const byteLength = view.getUint32(ptr - 4, true);
            const charLength = byteLength >> 1;
            const chars = new Uint16Array(this.exports.memory.buffer, ptr, charLength);
            return String.fromCharCode(...chars);
        }
        return '';
    }

    public dispatchBranch(choiceCode: string, nodePtr: number): PreloadCommand[] {
        if (!this.exports || typeof this.exports.dispatchBranch !== 'function') {
            console.warn('[WasmAdapter] dispatchBranch not available');
            void TelemetryReporter.report({
                type: 'LOG',
                name: 'wasm_dispatch_branch',
                status: 'warning',
                data: { choiceCode, nodePtr, reason: 'dispatchBranch not available' }
            });
            return [];
        }

        const codePtr = this.allocateString(choiceCode);
        this.exports.dispatchBranch(codePtr, nodePtr);

        const cmds = this.readCommands('BRANCH_DISPATCH');
        void TelemetryReporter.report({
            type: 'LOG',
            name: 'wasm_dispatch_branch',
            status: 'success',
            data: { choiceCode, nodePtr, commands: cmds.length }
        });
        return cmds;
    }

    public dispatch(trigger: string, ctx?: RuntimeContext): PreloadCommand[] {
        if (!this.exports) {
            console.warn('[WasmAdapter] WASM not ready');
            void TelemetryReporter.report({
                type: 'LOG',
                name: 'wasm_dispatch',
                status: 'warning',
                data: { trigger, reason: 'WASM not ready' }
            });
            return [];
        }

        if (typeof this.exports.dispatch === 'function') {
            if (ctx && typeof this.exports.setContextJson === 'function') {
                const ctxPtr = this.allocateString(JSON.stringify(ctx));
                if (ctxPtr) this.exports.setContextJson(ctxPtr);
            }
            const triggerPtr = this.allocateString(trigger);
            this.exports.dispatch(triggerPtr);
        } else {
            return [];
        }

        const cmds = this.readCommands(trigger);
        void TelemetryReporter.report({
            type: 'LOG',
            name: 'wasm_dispatch',
            status: 'success',
            data: { trigger, commands: cmds.length }
        });
        return cmds;
    }

    private readCommands(trigger: string): PreloadCommand[] {
        if (!this.exports) return [];

        // 优先使用 JSON 批量返回
        if (typeof this.exports.getCommandsJson === 'function') {
            console.log(`[WasmAdapter] Reading commands for trigger: ${trigger}`);
            try {
                const jsonPtr = this.exports.getCommandsJson();
                const jsonStr = this.readString(jsonPtr);
                const arr = JSON.parse(jsonStr) as any[];
                const out: PreloadCommand[] = [];

                for (const item of arr) {
                    if (!item) continue;

                    if (item.type === 1 && item.packId) { // LOAD_PACK
                        const pr = item.priority ?? 0;
                        const cancel = (item.cancelable ?? 0) === 1;
                        out.push({ type: 'LOAD_PACK', packId: item.packId, ...createMeta(pr, cancel, trigger, 'WASM Generated') });
                    } else if (item.type === 101) { // VCH_BRANCH_SWITCH
                        // 这里我们生成一个特殊的指令，或者直接通过事件总线派发
                        // 为了保持 FVS 模式，我们将其包装为 VOUCHER 指令
                        out.push({
                            type: 'VCH_BRANCH_SWITCH' as any,
                            newScriptId: item.newScriptId,
                            packId: item.packId,
                            timelineReset: item.timelineReset === 1,
                            ...createMeta(1, false, trigger, 'WASM Branch Voucher')
                        });
                    }
                }

                if (typeof this.exports.clearCommands === 'function') this.exports.clearCommands();
                return out;
            } catch (e) {
                console.error('[WasmAdapter] JSON parse failed', e);
            }
        }

        // 字段读取回退 (略，建议统一使用 JSON)
        if (typeof this.exports.clearCommands === 'function') this.exports.clearCommands();
        return [];
    }
}
