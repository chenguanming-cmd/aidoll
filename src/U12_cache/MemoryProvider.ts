import { ICacheProvider, CacheOptions } from './CacheTypes';

/**
 * L1 内存缓存提供者
 */
export class MemoryProvider implements ICacheProvider {
    public readonly name = 'Memory_L1';
    private cache: Map<string, { value: any; expiry: number }> = new Map();

    get<T>(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry) return null;

        // 检查过期
        if (entry.expiry !== 0 && entry.expiry < Date.now()) {
            this.delete(key);
            return null;
        }

        return entry.value as T;
    }

    set<T>(key: string, value: T, options?: CacheOptions): void {
        const ttl = options?.ttl ?? 0;
        const expiry = ttl > 0 ? Date.now() + ttl : 0;
        this.cache.set(key, { value, expiry });
    }

    delete(key: string): void {
        this.cache.delete(key);
    }

    clear(): void {
        this.cache.clear();
    }

    has(key: string): boolean {
        return this.get(key) !== null;
    }
}
