import { CacheStrategy } from '../strategy/CacheStrategy';

type CacheEntry = {
    url: string;
    strategy: CacheStrategy;
    loadedAt: number;
    lastAccessedAt: number;
    ownerId?: string; // PackId or ComponentId
    refCount: number;
    resource: any; // Image object, Blob, etc.
    expiryTimer?: any;
};

export class CacheManager {
    private static instance: CacheManager;
    private cache: Map<string, CacheEntry> = new Map();
    private weakCache: Map<string, WeakRef<any>> = new Map();

    // LRU 配置
    private readonly MAX_LRU_SIZE = 50;
    private lruList: string[] = [];

    private constructor() {
        // 启动定期清理任务 (每分钟)
        setInterval(() => this.checkExpiry(), 60000);
    }

    public static getInstance(): CacheManager {
        if (!CacheManager.instance) {
            CacheManager.instance = new CacheManager();
        }
        return CacheManager.instance;
    }

    /**
     * 注册已加载的资源
     * @param url 资源URL
     * @param strategy 缓存策略
     * @param resource 资源对象 (Image, Audio, etc.)
     * @param ownerId 所属 Pack 或组件 ID (用于 CS_02/CS_03)
     */
    public register(url: string, strategy: CacheStrategy, resource: any, ownerId?: string): void {
        const now = Date.now();

        // CS_06: 弱引用特殊处理
        if (strategy === CacheStrategy.CS_06_WEAK) {
            if (typeof WeakRef !== 'undefined') {
                this.weakCache.set(url, new WeakRef(resource));
                console.log(`[CacheManager] Registered WeakRef: ${url}`);
                return;
            } else {
                // 降级为 LRU
                console.warn(`[CacheManager] WeakRef not supported, fallback to LRU for: ${url}`);
                strategy = CacheStrategy.CS_04_LRU;
            }
        }

        let entry = this.cache.get(url);
        if (entry) {
            // 更新现有条目
            entry.lastAccessedAt = now;
            entry.refCount++;
            // 如果策略改变，更新策略 (通常以更持久的为准，这里简化为覆盖)
            if (strategy !== entry.strategy) {
                // 简单处理：如果新策略是全局，则升级
                if (strategy === CacheStrategy.CS_01_GLOBAL) entry.strategy = strategy;
            }
        } else {
            // 新建条目
            entry = {
                url,
                strategy,
                loadedAt: now,
                lastAccessedAt: now,
                ownerId,
                refCount: 1,
                resource
            };
            this.cache.set(url, entry);
        }

        // 策略特定逻辑
        switch (strategy) {
            case CacheStrategy.CS_04_LRU:
                this.updateLRU(url);
                break;
            case CacheStrategy.CS_05_TIME:
                this.scheduleExpiry(url, 5 * 60 * 1000); // 默认 5 分钟过期
                break;
        }

        console.log(`[CacheManager] Registered: ${url} [${strategy}]`);
    }

    /**
     * 访问资源 (更新 LRU/AccessTime)
     */
    public access(url: string): any | null {
        // 检查弱引用
        if (this.weakCache.has(url)) {
            const ref = this.weakCache.get(url);
            const res = ref?.deref();
            if (res) return res;
            this.weakCache.delete(url); // 已被回收
            return null;
        }

        const entry = this.cache.get(url);
        if (entry) {
            entry.lastAccessedAt = Date.now();
            if (entry.strategy === CacheStrategy.CS_04_LRU) {
                this.updateLRU(url);
            }
            return entry.resource;
        }
        return null;
    }

    /**
     * 释放指定 Pack 的资源 (CS_02/CS_03)
     */
    public releasePack(packId: string): void {
        console.log(`[CacheManager] Releasing resources for Pack: ${packId}`);
        const toRemove: string[] = [];

        this.cache.forEach((entry, url) => {
            // 仅释放属于该 Pack 且策略为 Scene Scope 的资源
            if (entry.ownerId === packId &&
                (entry.strategy === CacheStrategy.CS_02_SCENE_MANUAL ||
                    entry.strategy === CacheStrategy.CS_03_SCENE_AUTO)) {

                entry.refCount--;
                if (entry.refCount <= 0) {
                    toRemove.push(url);
                }
            }
        });

        toRemove.forEach(url => this.evict(url, 'Pack Unload'));
    }

    /**
     * 强制释放资源
     */
    public evict(url: string, reason: string): void {
        const entry = this.cache.get(url);
        if (entry) {
            // 清理资源 (如果是 Image 对象，可能需要设为 null 帮助 GC)
            entry.resource = null;
            if (entry.expiryTimer) clearTimeout(entry.expiryTimer);

            this.cache.delete(url);
            this.removeFromLRU(url);
            console.log(`[CacheManager] Evicted: ${url} Reason: ${reason}`);
        }
    }

    // --- 内部辅助方法 ---

    private updateLRU(url: string) {
        this.removeFromLRU(url);
        this.lruList.push(url); // 最新访问在末尾

        if (this.lruList.length > this.MAX_LRU_SIZE) {
            const oldest = this.lruList.shift(); // 移除头部 (最久未访问)
            if (oldest) this.evict(oldest, 'LRU Overflow');
        }
    }

    private removeFromLRU(url: string) {
        const idx = this.lruList.indexOf(url);
        if (idx !== -1) this.lruList.splice(idx, 1);
    }

    private scheduleExpiry(url: string, ttl: number) {
        const entry = this.cache.get(url);
        if (entry) {
            if (entry.expiryTimer) clearTimeout(entry.expiryTimer);
            entry.expiryTimer = setTimeout(() => {
                this.evict(url, 'Time Expired');
            }, ttl);
        }
    }

    private checkExpiry() {
        // 可以在这里实现更复杂的过期检查，目前主要依赖 setTimeout
        // 这里可以作为兜底
    }
}
