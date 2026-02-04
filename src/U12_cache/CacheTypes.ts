/**
 * 缓存配置选项
 */
export interface CacheOptions {
    ttl?: number;       // 过期时间 (毫秒)，0 表示永不过期
    namespace?: string; // 命名空间，用于隔离不同业务的数据
    priority?: number;  // 优先级，用于 L1 淘汰策略
}

/**
 * 缓存提供者接口
 */
export interface ICacheProvider {
    name: string;
    get<T>(key: string): T | null;
    set<T>(key: string, value: T, options?: CacheOptions): void;
    delete(key: string): void;
    clear(): void;
    has(key: string): boolean;
}
