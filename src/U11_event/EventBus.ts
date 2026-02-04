// 全局事件总线（跨领域）
// 用于发布/订阅模式，连接不同领域服务

type EventHandler<T> = (payload: T) => void | Promise<void>;

class EventBus {
    private handlers: Map<string, Set<EventHandler<any>>> = new Map();

    /**
     * 订阅事件
     * @param event 事件名称
     * @param handler 事件处理函数
     */
    subscribe<T>(event: string, handler: EventHandler<T>): void {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, new Set());
        }
        this.handlers.get(event)!.add(handler);
        console.log(`[EventBus] Subscribed to: ${event}`);
    }

    /**
     * 取消订阅事件
     * @param event 事件名称
     * @param handler 事件处理函数
     */
    unsubscribe<T>(event: string, handler: EventHandler<T>): void {
        const handlers = this.handlers.get(event);
        if (handlers) {
            handlers.delete(handler);
            if (handlers.size === 0) {
                this.handlers.delete(event);
            }
            console.log(`[EventBus] Unsubscribed from: ${event}`);
        }
    }

    /**
     * 发布事件
     * @param event 事件名称
     * @param payload 事件数据
     */
    publish<T>(event: string, payload: T): void {
        const handlers = this.handlers.get(event);
        if (handlers) {
            console.log(`[EventBus] Publishing: ${event}`, payload);
            handlers.forEach(async (h) => {
                try {
                    await h(payload);
                } catch (error) {
                    console.error(`[EventBus] Error in handler for ${event}:`, error);
                }
            });
        } else {
            console.warn(`[EventBus] No subscribers for: ${event}`);
        }
    }

    /**
     * 清除所有订阅
     */
    clear(): void {
        this.handlers.clear();
        console.log('[EventBus] All subscriptions cleared');
    }

    /**
     * 获取当前所有事件订阅情况（用于调试）
     */
    debug(): void {
        console.log('[EventBus] Current subscriptions:');
        this.handlers.forEach((handlers, event) => {
            console.log(`  - ${event}: ${handlers.size} handler(s)`);
        });
    }
}

// 导出单例
export const eventBus = new EventBus();
