/**
 * @file TelemetryReporter.ts
 * @description 发送遥测数据到监控服务器
 */

const REPORT_URL = 'http://localhost:8901/api/events';

export type TelemetryEvent = {
    ts: number;
    type: 'CMD' | 'EVT' | 'API' | 'LOG' | 'PERF';
    name: string;
    status?: string;
    traceId?: string;
    data?: any;
    origin?: string;
};

function sanitizeValue(value: any, depth: number): any {
    if (depth <= 0) return '[Truncated]';
    if (value === null || value === undefined) return value;
    if (typeof value === 'string') return value;
    if (typeof value === 'number' || typeof value === 'boolean') return value;
    if (Array.isArray(value)) return value.slice(0, 50).map(v => sanitizeValue(v, depth - 1));
    if (typeof value !== 'object') return String(value);

    const out: Record<string, any> = {};
    const keys = Object.keys(value).slice(0, 100);
    for (const k of keys) {
        const lk = k.toLowerCase();
        if (
            lk.includes('password') ||
            lk.includes('token') ||
            lk.includes('authorization') ||
            lk.includes('verificationcode') ||
            lk === 'code' ||
            lk.includes('phone') ||
            lk.includes('idcard') ||
            lk.includes('身份证')
        ) {
            out[k] = '[REDACTED]';
            continue;
        }
        out[k] = sanitizeValue((value as any)[k], depth - 1);
    }
    return out;
}

function sanitizeEvent(evt: TelemetryEvent): TelemetryEvent {
    const safe: TelemetryEvent = {
        ...evt,
        data: sanitizeValue(evt.data, 6),
    };
    return safe;
}

function getQueryParam(key: string): string | null {
    if (typeof window === 'undefined') return null;
    try {
        const url = new URL(window.location.href);
        const v = url.searchParams.get(key);
        if (v !== null) return v;
    } catch { }
    const hash = window.location.hash || '';
    const qIndex = hash.indexOf('?');
    if (qIndex < 0) return null;
    const params = new URLSearchParams(hash.slice(qIndex + 1));
    return params.get(key);
}

function isEmbeddedMode(): boolean {
    return getQueryParam('embed') === '1';
}

function isIframe(): boolean {
    if (typeof window === 'undefined') return false;
    try {
        return !!(window.parent && window.parent !== window);
    } catch {
        return false;
    }
}

function hasQueryParam(key: string): boolean {
    return getQueryParam(key) !== null;
}

function getFlagParam(key: string): boolean {
    const v = getQueryParam(key);
    if (v === null) return false;
    return v === '1' || v === 'true' || v === 'yes' || v === 'on';
}

function shouldLogTelemetry(): boolean {
    if (getFlagParam('telemetry_log')) return true;
    if (getFlagParam('telemetry_pretty')) return true;
    if (hasQueryParam('telemetry_filter')) return true;
    return false;
}

function shouldRedactTelemetry(): boolean {
    const v = getQueryParam('telemetry_redact');
    if (v === '0' || v === 'false' || v === 'off') return false;
    return true;
}

function getTelemetryFilters(): string[] {
    const raw = getQueryParam('telemetry_filter');
    if (!raw) return [];
    return raw
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
        .slice(0, 20);
}

function shouldLogEvent(name: string): boolean {
    const filters = getTelemetryFilters();
    if (!filters.length) return true;
    const n = String(name || '');
    return filters.some(f => n.includes(f));
}

function isPrettyTelemetry(): boolean {
    return getFlagParam('telemetry_pretty');
}

function styleByStatus(status?: TelemetryEvent['status']): string {
    if (status === 'success') return 'color: #065f46; font-weight: bold';
    if (status === 'failure') return 'color: #991b1b; font-weight: bold';
    if (status === 'warning') return 'color: #92400e; font-weight: bold';
    if (status === 'running') return 'color: #1d4ed8; font-weight: bold';
    return 'color: #111827; font-weight: bold';
}

function isLocalReportUrl(url: string): boolean {
    try {
        const u = new URL(url);
        const host = (u.hostname || '').toLowerCase();
        return host === 'localhost' || host === '127.0.0.1';
    } catch {
        return false;
    }
}

function shouldPostToServer(): boolean {
    if (getQueryParam('telemetry_post') === '1') return true;
    if (isEmbeddedMode()) return false;
    if (isLocalReportUrl(REPORT_URL)) return false;
    return true;
}

export class TelemetryReporter {
    private static traceId: string = '';
    private static postDisabledUntilMs: number = 0;
    private static postBackoffMs: number = 2000;

    static setTraceId(id: string) {
        this.traceId = id;
    }

    static async report(event: Omit<TelemetryEvent, 'ts' | 'traceId'>) {
        const rawEvent: TelemetryEvent = {
            ts: Date.now(),
            traceId: this.traceId || `trace-${Date.now()}`,
            ...event
        };
        const fullEvent = shouldRedactTelemetry() ? sanitizeEvent(rawEvent) : rawEvent;

        if (shouldLogTelemetry() && shouldLogEvent(fullEvent.name)) {
            if (isPrettyTelemetry()) {
                const title = `[Telemetry] ${fullEvent.type} ${fullEvent.name} ${fullEvent.status ?? ''} (${fullEvent.traceId})`;
                console.groupCollapsed(`%c${title}`, styleByStatus(fullEvent.status));
                if (fullEvent.data !== undefined) console.log('data=', fullEvent.data);
                console.log(fullEvent);
                console.groupEnd();
            } else {
                console.log(`[TelemetryReporter] Reporting: ${fullEvent.name}`, fullEvent);
            }
        }

        // 中文注解：在 iframe 环境下，直接把遥测事件通过 postMessage 推送到父窗口（观测平台）
        // 说明：原逻辑仅在 embed=1 时发送；这里放宽为“只要在 iframe”即可，避免参数丢失导致日志不上屏
        if (isIframe()) {
            try {
                window.parent.postMessage(
                    {
                        __aidoll_observer__: true,
                        kind: 'telemetry',
                        event: fullEvent
                    },
                    '*'
                );
            } catch { }
        }

        if (!shouldPostToServer()) return;

        const now = Date.now();
        if (now < this.postDisabledUntilMs) return;

        try {
            const response = await fetch(REPORT_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(fullEvent)
            });
            if (!response.ok) {
                this.postDisabledUntilMs = Date.now() + this.postBackoffMs;
                this.postBackoffMs = Math.min(this.postBackoffMs * 2, 60000);
            }
        } catch (error) {
            this.postDisabledUntilMs = Date.now() + this.postBackoffMs;
            this.postBackoffMs = Math.min(this.postBackoffMs * 2, 60000);
        }
    }
}
