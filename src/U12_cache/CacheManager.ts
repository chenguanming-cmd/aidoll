import { CacheOptions } from './CacheTypes';
import { MemoryProvider } from './MemoryProvider';
import { StorageProvider } from './StorageProvider';

/**
 * 全局缓存管理器 (Facade)
 * 提供双层缓存 (L1 Memory + L2 Storage) 的统一访问接口
 */
export class CacheManager {
    private static instance: CacheManager;
    private l1: MemoryProvider;
    private l2: StorageProvider;

    private constructor() {
        this.l1 = new MemoryProvider();
        this.l2 = new StorageProvider();
    }

    public static getInstance(): CacheManager {
        if (!CacheManager.instance) {
            CacheManager.instance = new CacheManager();
        }
        return CacheManager.instance;
    }

    /**
     * 获取缓存数据
     * 逻辑：先查 L1，未命中则查 L2 并回填到 L1
     */
    public get<T>(key: string, namespace?: string): T | null {
        const fullKey = namespace ? `${namespace}:${key}` : key;

        // 1. 尝试从 L1 获取
        let value = this.l1.get<T>(fullKey);
        if (value !== null) {
            // console.log(`[CacheManager] L1 Hit: ${fullKey}`);
            return value;
        }

        // 2. 尝试从 L2 获取
        value = this.l2.get<T>(fullKey);
        if (value !== null) {
            // console.log(`[CacheManager] L2 Hit: ${fullKey}, Hydrating L1`);
            // 回填到 L1 (假设 L2 的数据在当前会话内有效)
            this.l1.set(fullKey, value);
            return value;
        }

        // console.log(`[CacheManager] Miss: ${fullKey}`);
        return null;
    }

    /**
     * 设置缓存数据
     * 逻辑：同时写入 L1 和 L2
     */
    public set<T>(key: string, value: T, options?: CacheOptions): void {
        const fullKey = options?.namespace ? `${options.namespace}:${key}` : key;

        this.l1.set(fullKey, value, options);
        this.l2.set(fullKey, value, options);

        // console.log(`[CacheManager] Set: ${fullKey}`);
    }

    /**
     * 删除缓存数据
     */
    public delete(key: string, namespace?: string): void {
        const fullKey = namespace ? `${namespace}:${key}` : key;
        this.l1.delete(fullKey);
        this.l2.delete(fullKey);
    }

    /**
     * 清空所有缓存
     */
    public clear(): void {
        this.l1.clear();
        this.l2.clear();
        console.log('[CacheManager] All caches cleared');
    }
}

// 导出单例
export const cacheManager = CacheManager.getInstance();
