import { ICacheProvider, CacheOptions } from './CacheTypes';

/**
 * L2 持久化存储提供者 (基于 LocalStorage)
 */
export class StorageProvider implements ICacheProvider {
    public readonly name = 'Storage_L2';
    private readonly prefix = 'AID_CACHE_';

    get<T>(key: string): T | null {
        const raw = localStorage.getItem(this.prefix + key);
        if (!raw) return null;

        try {
            const entry = JSON.parse(raw);
            // 检查过期
            if (entry.expiry !== 0 && entry.expiry < Date.now()) {
                this.delete(key);
                return null;
            }
            return entry.value as T;
        } catch (e) {
            console.error(`[StorageProvider] Failed to parse cache entry for key: ${key}`, e);
            return null;
        }
    }

    set<T>(key: string, value: T, options?: CacheOptions): void {
        const ttl = options?.ttl ?? 0;
        const expiry = ttl > 0 ? Date.now() + ttl : 0;
        const entry = { value, expiry };

        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(entry));
        } catch (e) {
            console.warn(`[StorageProvider] Failed to write to storage for key: ${key}`, e);
        }
    }

    delete(key: string): void {
        localStorage.removeItem(this.prefix + key);
    }

    clear(): void {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                keysToRemove.push(key);
            }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
    }

    has(key: string): boolean {
        return this.get(key) !== null;
    }
}
