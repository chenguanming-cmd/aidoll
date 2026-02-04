import type { PreloadCommand } from '../command/PreloadCommand';
import { createMeta } from '../command/PreloadCommand';
import { getAllPacks } from './Registry';
import type { RuntimeContext } from '../types/RuntimeContext';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

const preloadWasmUrl = new URL('../../../static/preload_engine.wasm', import.meta.url).href;

export class WasmAdapter {
    private static instance: WasmAdapter;
    private wasmInstance: WebAssembly.Instance | null = null;
    private exports: any = null;
    private hasStringRuntime: boolean = false;
    private isInitialized: boolean = false;
    private initPromise: Promise<void> | null = null;
    private guiDebugRan: boolean = false;
    private guiCanvasRaf: number = 0;
    private guiAssetUrlById: Record<number, string> = {
        1: '/static/videos/P_0_E_3.mp4',
        2: '/static/images/P_0/P_0_E_2.png',
        3: '/static/images/P_0/P_0_E_13.png',
        4: '/static/images/P_0/P_0_E_16.png',
    };
    private guiAssetCache: Map<number, { status: 'loading' | 'ready' | 'error'; img?: CanvasImageSource }> = new Map();
    private guiStringCache: Record<string, { value: string; ptr: number }> = {};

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

    public async debugGuiProtocolOnce(): Promise<void> {
        if (!(import.meta.env && import.meta.env.DEV)) return;
        if (this.guiDebugRan) return;
        this.guiDebugRan = true;

        await this.init();
        const exports: any = this.exports;
        if (!exports || !exports.memory) {
            console.warn('[WasmAdapter][GUI] WASM not ready');
            return;
        }

        if (typeof exports.gui_protocol_init !== 'function' || typeof exports.gui_emit_test_commands !== 'function') {
            console.warn('[WasmAdapter][GUI] gui protocol exports not found, skip');
            return;
        }

        exports.gui_protocol_init();
        exports.gui_emit_test_commands();

        const parsed = this.parseGuiCommandBuffer(exports);
        console.log('[WasmAdapter][GUI] ✅ Parsed GUI command stream:', parsed);
    }

    private parseGuiCommandBuffer(exports: any): Array<Record<string, any>> {
        const cmdPtr = typeof exports.gui_get_cmd_buffer_ptr === 'function' ? (exports.gui_get_cmd_buffer_ptr() >>> 0) : 0;
        if (!cmdPtr) return [];

        const buffer = exports.memory.buffer as ArrayBuffer;
        const dv = new DataView(buffer);
        const u32 = new Uint32Array(buffer);

        const lenU32 = u32[(cmdPtr / 4) | 0] >>> 0;
        const out: Array<Record<string, any>> = [];

        let i = 0;
        const streamBase = ((cmdPtr / 4) | 0) + 1;

        const readU32 = () => u32[streamBase + (i++)] >>> 0;

        const readF32FromU32Bits = (bits: number) => {
            const tmp = new ArrayBuffer(4);
            new DataView(tmp).setUint32(0, bits >>> 0, true);
            return new DataView(tmp).getFloat32(0, true);
        };

        while (i < lenU32) {
            const op = readU32();

            if (op === 1) {
                out.push({ op: 'OP_BEGIN_FRAME' });
                continue;
            }

            if (op === 2) {
                out.push({ op: 'OP_END_FRAME' });
                continue;
            }

            if (op === 6) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const color = readU32();
                out.push({ op: 'OP_DRAW_RECT', x, y, w, h, color: `0x${color.toString(16).padStart(8, '0')}` });
                continue;
            }

            if (op === 5) {
                const strPtr = readU32();
                const x = readU32();
                const y = readU32();
                const color = readU32();
                const text = this.readGuiStringFromPool(dv, buffer, strPtr);
                out.push({ op: 'OP_DRAW_TEXT', strPtr, text, x, y, color: `0x${color.toString(16).padStart(8, '0')}` });
                continue;
            }

            if (op === 3) {
                const a = readF32FromU32Bits(readU32());
                const b = readF32FromU32Bits(readU32());
                const c = readF32FromU32Bits(readU32());
                const d = readF32FromU32Bits(readU32());
                const e = readF32FromU32Bits(readU32());
                const f = readF32FromU32Bits(readU32());
                out.push({ op: 'OP_SET_TRANSFORM', a, b, c, d, e, f });
                continue;
            }

            if (op === 4) {
                const id = readU32();
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                out.push({ op: 'OP_DRAW_IMG', id, x, y, w, h });
                continue;
            }

            if (op === 7) {
                const sizePx = readU32();
                const weight = readU32();
                const family = readU32();
                const align = readU32();
                const baseline = readU32();
                out.push({ op: 'OP_SET_TEXT_STYLE', sizePx, weight, family, align, baseline });
                continue;
            }

            if (op === 8) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const r = readU32();
                const color = readU32();
                out.push({ op: 'OP_DRAW_ROUNDED_RECT', x, y, w, h, r, color: `0x${color.toString(16).padStart(8, '0')}` });
                continue;
            }

            if (op === 9) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const r = readU32();
                const colorTop = readU32();
                const colorBottom = readU32();
                out.push({
                    op: 'OP_DRAW_LINEAR_GRADIENT_RECT',
                    x,
                    y,
                    w,
                    h,
                    r,
                    colorTop: `0x${colorTop.toString(16).padStart(8, '0')}`,
                    colorBottom: `0x${colorBottom.toString(16).padStart(8, '0')}`
                });
                continue;
            }

            if (op === 10) {
                const alpha255 = readU32();
                out.push({ op: 'OP_SET_GLOBAL_ALPHA', alpha255 });
                continue;
            }

            if (op === 11) {
                out.push({ op: 'OP_SAVE' });
                continue;
            }

            if (op === 12) {
                out.push({ op: 'OP_RESTORE' });
                continue;
            }

            if (op === 13) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                out.push({ op: 'OP_CLIP_RECT', x, y, w, h });
                continue;
            }

            if (op === 14) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const iconId = readU32();
                const iconW = readU32();
                const iconH = readU32();
                const iconMargin = readU32();
                const textPtr = readU32();
                const textColor = readU32();
                const text = this.readGuiStringFromPool(dv, buffer, textPtr);
                out.push({
                    op: 'OP_DRAW_ICON_TEXT_CENTERED',
                    x,
                    y,
                    w,
                    h,
                    iconId,
                    iconW,
                    iconH,
                    iconMargin,
                    textPtr,
                    text,
                    textColor: `0x${textColor.toString(16).padStart(8, '0')}`,
                });
                continue;
            }

            if (op === 15) {
                const baseX = readU32();
                const centerY = readU32();
                const textPtr = readU32();
                const color = readU32();
                const caretW = readU32();
                const caretH = readU32();
                const text = this.readGuiStringFromPool(dv, buffer, textPtr);
                out.push({
                    op: 'OP_DRAW_TEXT_CARET',
                    baseX,
                    centerY,
                    textPtr,
                    text,
                    caretW,
                    caretH,
                    color: `0x${color.toString(16).padStart(8, '0')}`,
                });
                continue;
            }

            out.push({ op: `UNKNOWN(${op})` });
            break;
        }

        return out;
    }

    private readGuiStringFromPool(dv: DataView, buffer: ArrayBuffer, strPtr: number): string {
        if (!strPtr) return '';
        const lenPtr = (strPtr - 4) >>> 0;
        if (lenPtr + 4 > buffer.byteLength) return '';

        const byteLen = dv.getUint32(lenPtr, true) >>> 0;
        if (strPtr + byteLen > buffer.byteLength) return '';

        const bytes = new Uint8Array(buffer, strPtr, byteLen);
        try {
            return new TextDecoder('utf-8').decode(bytes);
        } catch {
            let s = '';
            for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
            return s;
        }
    }

    private resolveCanvasTarget(target: any): { canvas: HTMLCanvasElement; sizeEl: HTMLElement } | null {
        if (!target) return null;

        const unwrapped = (target && (target as any).$el) ? (target as any).$el : target;

        if (typeof HTMLCanvasElement !== 'undefined' && unwrapped instanceof HTMLCanvasElement) {
            return { canvas: unwrapped, sizeEl: unwrapped };
        }

        if (typeof HTMLElement !== 'undefined' && unwrapped instanceof HTMLElement) {
            const found = unwrapped.querySelector('canvas');
            if (found && typeof HTMLCanvasElement !== 'undefined' && found instanceof HTMLCanvasElement) {
                const sizeEl = (found.clientWidth > 0 && found.clientHeight > 0) ? found : unwrapped;
                return { canvas: found, sizeEl };
            }
        }

        return null;
    }

    public startGuiCanvasDemo(canvasTarget: any): void {
        if (!(import.meta.env && import.meta.env.DEV)) return;
        if (this.guiCanvasRaf) return;

        const tick = async () => {
            await this.renderGuiFrameToCanvas(canvasTarget, { emitTestCommands: false });
            this.guiCanvasRaf = requestAnimationFrame(tick);
        };

        this.guiCanvasRaf = requestAnimationFrame(tick);
    }

    public stopGuiCanvasDemo(): void {
        if (this.guiCanvasRaf) cancelAnimationFrame(this.guiCanvasRaf);
        this.guiCanvasRaf = 0;
    }

    public async renderGuiFrameToCanvas(canvasTarget: any, opts: { emitTestCommands?: boolean } = {}): Promise<void> {
        await this.init();
        const exports: any = this.exports;
        if (!exports || !exports.memory) return;

        if (typeof exports.gui_get_cmd_buffer_ptr !== 'function') return;
        if (opts.emitTestCommands && typeof exports.gui_emit_test_commands === 'function') exports.gui_emit_test_commands();
        if (!opts.emitTestCommands) {
            if (typeof exports.gui_emit_login_frame === 'function') exports.gui_emit_login_frame();
            else if (typeof exports.gui_emit_test_commands === 'function') exports.gui_emit_test_commands();
        }

        const resolved = this.resolveCanvasTarget(canvasTarget);
        if (!resolved) return;
        const canvas = resolved.canvas;
        const sizeEl = resolved.sizeEl;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const cssW = Math.max(1, sizeEl.clientWidth || canvas.width);
        const cssH = Math.max(1, sizeEl.clientHeight || canvas.height);
        const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
        const needW = Math.max(1, Math.round(cssW * dpr));
        const needH = Math.max(1, Math.round(cssH * dpr));
        if (canvas.width !== needW) canvas.width = needW;
        if (canvas.height !== needH) canvas.height = needH;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        ctx.clearRect(0, 0, cssW, cssH);

        try {
            this.execGuiCommandBuffer(ctx, exports, dpr);
        } catch (e) {
            if (import.meta.env && import.meta.env.DEV) console.error('[WasmAdapter] execGuiCommandBuffer failed', e);
        }
    }

    private ensureGuiAssetLoaded(id: number): void {
        if (this.guiAssetCache.has(id)) return;
        const url = this.guiAssetUrlById[id];
        if (!url) {
            this.guiAssetCache.set(id, { status: 'error' });
            return;
        }

        if (url.endsWith('.mp4')) {
            if (typeof document === 'undefined') {
                this.guiAssetCache.set(id, { status: 'error' });
                return;
            }
            const video = document.createElement('video');
            video.src = url;
            video.muted = true;
            video.loop = true;
            (video as any).playsInline = true;
            (video as any).preload = 'auto';
            this.guiAssetCache.set(id, { status: 'loading' });
            video.oncanplay = () => {
                this.guiAssetCache.set(id, { status: 'ready', img: video });
                const p = video.play();
                if (p && typeof (p as any).catch === 'function') (p as any).catch(() => { });
            };
            video.onerror = () => {
                this.guiAssetCache.set(id, { status: 'error' });
            };
            video.load();
            return;
        }

        if (typeof Image === 'undefined') {
            this.guiAssetCache.set(id, { status: 'error' });
            return;
        }

        const img = new Image();
        (img as any).decoding = 'async';
        this.guiAssetCache.set(id, { status: 'loading' });
        img.onload = () => {
            this.guiAssetCache.set(id, { status: 'ready', img });
        };
        img.onerror = () => {
            this.guiAssetCache.set(id, { status: 'error' });
        };
        img.src = url;
    }

    private execGuiCommandBuffer(ctx: CanvasRenderingContext2D, exports: any, dpr: number): void {
        const cmdPtr = (exports.gui_get_cmd_buffer_ptr() >>> 0) as number;
        if (!cmdPtr) return;

        const buffer = exports.memory.buffer as ArrayBuffer;
        const dv = new DataView(buffer);
        const u32 = new Uint32Array(buffer);

        const lenU32 = u32[(cmdPtr / 4) | 0] >>> 0;
        const streamBase = ((cmdPtr / 4) | 0) + 1;
        let i = 0;

        const readU32 = () => u32[streamBase + (i++)] >>> 0;

        const readF32FromU32Bits = (bits: number) => {
            const tmp = new ArrayBuffer(4);
            new DataView(tmp).setUint32(0, bits >>> 0, true);
            return new DataView(tmp).getFloat32(0, true);
        };

        const applyTextStyle = (sizePx: number, weight: number, familyId: number, align: number, baseline: number) => {
            const family = this.guiDecodeFontFamily(familyId);
            const w = weight > 0 ? weight : 400;
            const s = sizePx > 0 ? sizePx : 14;
            ctx.font = `${w} ${s}px ${family}`;
            ctx.textAlign = align === 1 ? 'center' : (align === 2 ? 'right' : 'left');
            ctx.textBaseline = baseline === 0 ? 'top' : (baseline === 1 ? 'middle' : (baseline === 3 ? 'bottom' : 'alphabetic'));
        };

        const roundedRectPath = (x: number, y: number, w: number, h: number, r: number) => {
            const rr = Math.max(0, Math.min(r, Math.min(w, h) / 2));
            ctx.beginPath();
            if (rr <= 0) {
                ctx.rect(x, y, w, h);
                return;
            }
            ctx.moveTo(x + rr, y);
            ctx.arcTo(x + w, y, x + w, y + h, rr);
            ctx.arcTo(x + w, y + h, x, y + h, rr);
            ctx.arcTo(x, y + h, x, y, rr);
            ctx.arcTo(x, y, x + w, y, rr);
            ctx.closePath();
        };

        while (i < lenU32) {
            const op = readU32();

            if (op === 1) {
                continue;
            }

            if (op === 2) {
                continue;
            }

            if (op === 6) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const color = readU32();
                ctx.fillStyle = this.decodeAarrggbbToRgba(color);
                ctx.fillRect(x, y, w, h);
                continue;
            }

            if (op === 5) {
                const strPtr = readU32();
                const x = readU32();
                const y = readU32();
                const color = readU32();
                const text = this.readGuiStringFromPool(dv, buffer, strPtr);
                ctx.fillStyle = this.decodeAarrggbbToRgba(color);
                ctx.fillText(text, x, y);
                continue;
            }

            if (op === 3) {
                const a = readF32FromU32Bits(readU32());
                const b = readF32FromU32Bits(readU32());
                const c = readF32FromU32Bits(readU32());
                const d = readF32FromU32Bits(readU32());
                const e = readF32FromU32Bits(readU32());
                const f = readF32FromU32Bits(readU32());
                ctx.setTransform(a * dpr, b * dpr, c * dpr, d * dpr, e * dpr, f * dpr);
                continue;
            }

            if (op === 4) {
                const id = readU32();
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const entry = this.guiAssetCache.get(id);
                if (!entry) {
                    this.ensureGuiAssetLoaded(id);
                } else if (entry.status === 'ready' && entry.img) {
                    const src: any = entry.img as any;
                    if (typeof HTMLVideoElement !== 'undefined' && src instanceof HTMLVideoElement) {
                        if (src.readyState < 2) continue;
                    }
                    if (id === 1) {
                        const sw = (typeof HTMLVideoElement !== 'undefined' && src instanceof HTMLVideoElement)
                            ? (src.videoWidth || 0)
                            : ((src.naturalWidth || 0) as number);
                        const sh = (typeof HTMLVideoElement !== 'undefined' && src instanceof HTMLVideoElement)
                            ? (src.videoHeight || 0)
                            : ((src.naturalHeight || 0) as number);
                        if (sw > 0 && sh > 0) {
                            const targetRatio = w / h;
                            const srcRatio = sw / sh;
                            let cropW = sw;
                            let cropH = sh;
                            if (srcRatio > targetRatio) {
                                cropW = Math.round(sh * targetRatio);
                                cropH = sh;
                            } else {
                                cropW = sw;
                                cropH = Math.round(sw / targetRatio);
                            }
                            const sx = Math.max(0, Math.round((sw - cropW) / 2));
                            const sy = Math.max(0, Math.round((sh - cropH) / 2));
                            try {
                                ctx.drawImage(entry.img as any, sx, sy, cropW, cropH, x, y, w, h);
                            } catch { }
                        } else {
                            try {
                                ctx.drawImage(entry.img as any, x, y, w, h);
                            } catch { }
                        }
                    } else {
                        try {
                            ctx.drawImage(entry.img as any, x, y, w, h);
                        } catch { }
                    }
                }
                continue;
            }

            if (op === 7) {
                const sizePx = readU32();
                const weight = readU32();
                const family = readU32();
                const align = readU32();
                const baseline = readU32();
                applyTextStyle(sizePx, weight, family, align, baseline);
                continue;
            }

            if (op === 8) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const r = readU32();
                const color = readU32();
                ctx.fillStyle = this.decodeAarrggbbToRgba(color);
                roundedRectPath(x, y, w, h, r);
                ctx.fill();
                continue;
            }

            if (op === 9) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const r = readU32();
                const colorTop = readU32();
                const colorBottom = readU32();
                const grad = ctx.createLinearGradient(0, y, 0, y + h);
                grad.addColorStop(0, this.decodeAarrggbbToRgba(colorTop));
                grad.addColorStop(1, this.decodeAarrggbbToRgba(colorBottom));
                ctx.fillStyle = grad;
                roundedRectPath(x, y, w, h, r);
                ctx.fill();
                continue;
            }

            if (op === 10) {
                const alpha255 = readU32();
                const a = Math.max(0, Math.min(255, alpha255)) / 255;
                ctx.globalAlpha = a;
                continue;
            }

            if (op === 11) {
                ctx.save();
                continue;
            }

            if (op === 12) {
                ctx.restore();
                continue;
            }

            if (op === 13) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                ctx.beginPath();
                ctx.rect(x, y, w, h);
                ctx.clip();
                continue;
            }

            if (op === 14) {
                const x = readU32();
                const y = readU32();
                const w = readU32();
                const h = readU32();
                const iconId = readU32();
                const iconW = readU32();
                const iconH = readU32();
                const iconMargin = readU32();
                const textPtr = readU32();
                const textColor = readU32();

                const text = this.readGuiStringFromPool(dv, buffer, textPtr);

                ctx.save();
                ctx.textAlign = 'left';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = this.decodeAarrggbbToRgba(textColor);

                const textW = ctx.measureText(text).width;
                const groupW = iconW + iconMargin + textW;
                const startX = x + Math.max(0, (w - groupW) / 2);
                const iconX = startX;
                const iconY = y + (h - iconH) / 2;
                const textX = startX + iconW + iconMargin;
                const textY = y + h / 2;

                const entry = this.guiAssetCache.get(iconId);
                if (!entry) {
                    this.ensureGuiAssetLoaded(iconId);
                } else if (entry.status === 'ready' && entry.img) {
                    try {
                        ctx.drawImage(entry.img as any, iconX, iconY, iconW, iconH);
                    } catch { }
                }

                ctx.fillText(text, textX, textY);
                ctx.restore();
                continue;
            }

            if (op === 15) {
                const baseX = readU32();
                const centerY = readU32();
                const textPtr = readU32();
                const color = readU32();
                const caretW = readU32();
                const caretH = readU32();

                const text = this.readGuiStringFromPool(dv, buffer, textPtr);
                const w = ctx.measureText(text).width;
                const caretX = w > 0 ? (baseX + w + 1) : baseX;
                const caretY = centerY - caretH / 2;
                ctx.fillStyle = this.decodeAarrggbbToRgba(color);
                ctx.fillRect(caretX, caretY, caretW, caretH);
                continue;
            }

            if (op === 16) {
                const color = readU32();
                const blur = readU32();
                const offsetX = (readU32() | 0) as number;
                const offsetY = (readU32() | 0) as number;
                ctx.shadowColor = this.decodeAarrggbbToRgba(color);
                ctx.shadowBlur = blur;
                ctx.shadowOffsetX = offsetX;
                ctx.shadowOffsetY = offsetY;
                continue;
            }

            break;
        }
    }

    private guiDecodeFontFamily(id: number): string {
        if (id === 1) return '"Ubuntu-bold", "Ubuntu", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
        if (id === 2) return 'Roboto, system-ui, -apple-system, "Segoe UI", Arial, sans-serif';
        if (id === 3) return 'Helvetica, Arial, system-ui, -apple-system, "Segoe UI", sans-serif';
        if (id === 0) return '"Ubuntu-regular", "Ubuntu", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
        return 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    }

    private decodeAarrggbbToRgba(color: number): string {
        const a = (color >>> 24) & 0xff;
        const r = (color >>> 16) & 0xff;
        const g = (color >>> 8) & 0xff;
        const b = color & 0xff;
        const alpha = Math.max(0, Math.min(1, a / 255));
        return `rgba(${r},${g},${b},${alpha})`;
    }

    public guiPointerDown(x: number, y: number, pointerId = 0): void {
        const exports: any = this.exports;
        if (!exports) return;
        const ix = Math.max(0, x | 0);
        const iy = Math.max(0, y | 0);
        const pid = pointerId | 0;

        if (typeof exports.gui_pointer_down === 'function') {
            exports.gui_pointer_down(ix, iy, pid);
            return;
        }

        if (typeof exports.gui_input_pointer === 'function') {
            exports.gui_input_pointer(0, ix, iy, pid);
        }
    }

    public guiPointerUp(x: number, y: number, pointerId = 0): void {
        const exports: any = this.exports;
        if (!exports) return;
        const ix = Math.max(0, x | 0);
        const iy = Math.max(0, y | 0);
        const pid = pointerId | 0;

        if (typeof exports.gui_pointer_up === 'function') {
            exports.gui_pointer_up(ix, iy, pid);
            return;
        }

        if (typeof exports.gui_input_pointer === 'function') {
            exports.gui_input_pointer(1, ix, iy, pid);
        }
    }

    public guiPointerMove(x: number, y: number, pointerId = 0): void {
        const exports: any = this.exports;
        if (!exports) return;
        const ix = Math.max(0, x | 0);
        const iy = Math.max(0, y | 0);
        const pid = pointerId | 0;

        if (typeof exports.gui_pointer_move === 'function') {
            exports.gui_pointer_move(ix, iy, pid);
            return;
        }

        if (typeof exports.gui_input_pointer === 'function') {
            exports.gui_input_pointer(2, ix, iy, pid);
        }
    }

    public guiPointerEvent(kind: 'down' | 'up' | 'move', x: number, y: number, pointerId = 0): void {
        if (kind === 'down') {
            this.guiPointerDown(x, y, pointerId);
            return;
        }
        if (kind === 'up') {
            this.guiPointerUp(x, y, pointerId);
            return;
        }
        this.guiPointerMove(x, y, pointerId);
    }

    public guiSetLoginState(state: {
        nowMs: number;
        phoneText: string;
        codeText: string;
        phoneError: string;
        loginError: string;
        flags: number;
        sendCooldownUntilMs?: number;
    }): void {
        const exports: any = this.exports;
        if (!exports) return;

        const phoneText = (state.phoneText ?? '').slice(0, 64);
        const codeText = (state.codeText ?? '').slice(0, 16);
        const phoneError = (state.phoneError ?? '').slice(0, 160);
        const loginError = (state.loginError ?? '').slice(0, 160);

        if (typeof exports.gui_set_now_ms === 'function') exports.gui_set_now_ms(state.nowMs >>> 0);
        if (typeof exports.gui_set_phone_text === 'function') exports.gui_set_phone_text(this.guiGetPinnedStringPtr('phoneText', phoneText));
        if (typeof exports.gui_set_code_text === 'function') exports.gui_set_code_text(this.guiGetPinnedStringPtr('codeText', codeText));
        if (typeof exports.gui_set_phone_error === 'function') exports.gui_set_phone_error(this.guiGetPinnedStringPtr('phoneError', phoneError));
        if (typeof exports.gui_set_login_error === 'function') exports.gui_set_login_error(this.guiGetPinnedStringPtr('loginError', loginError));
        if (typeof exports.gui_set_flags === 'function') exports.gui_set_flags(state.flags >>> 0);
        if (typeof exports.gui_set_send_cooldown_until_ms === 'function') {
            exports.gui_set_send_cooldown_until_ms((state.sendCooldownUntilMs ?? 0) >>> 0);
        }
    }

    public guiConsumeAction(): number {
        const exports: any = this.exports;
        if (!exports) return 0;
        if (typeof exports.gui_consume_action === 'function') return exports.gui_consume_action() | 0;
        return 0;
    }

    private guiGetPinnedStringPtr(key: string, value: string): number {
        const exports: any = this.exports;
        if (!exports) return 0;

        const v = value ?? '';
        const cached = this.guiStringCache[key];
        if (cached && cached.value === v && cached.ptr) return cached.ptr;

        let newPtr = 0;
        if (typeof exports.__newString === 'function') {
            newPtr = exports.__newString(v);
        } else if (typeof exports.__new === 'function' && typeof exports.getStringId === 'function') {
            const stringId = exports.getStringId();
            const ptr = exports.__new(v.length << 1, stringId);
            const view = new Uint16Array(exports.memory.buffer, ptr, v.length);
            for (let i = 0; i < v.length; i++) view[i] = v.charCodeAt(i);
            newPtr = ptr;
        } else {
            return 0;
        }

        if (newPtr && typeof exports.__pin === 'function') exports.__pin(newPtr);
        if (cached?.ptr && typeof exports.__unpin === 'function') exports.__unpin(cached.ptr);

        this.guiStringCache[key] = { value: v, ptr: newPtr >>> 0 };
        if (typeof exports.__collect === 'function') exports.__collect();
        return newPtr >>> 0;
    }
}
