// 资源解析器：负责将组件ID映射为真实的资源URL
// 策略：约定优于配置 (Convention over Configuration) + 静态映射兜底 + 动态配置 (pack_assets.json)

export class AssetResolver {
    // 1. 静态映射表 (用于处理不符合命名规范的特殊资源)
    // 可以在这里硬编码，或者后续从 pack_assets.json 读取
    private static readonly explicitMap: Map<string, string> = new Map([
        // 示例：特殊映射
        // ['P_1_C_9', 'API_USER_AVATAR'], // 标记为需要 API 获取
        ['P_1_C_25', 'API_CAROUSEL'],   // 标记为需要 API 获取
    ]);

    // 2. 动态映射表 (来自 pack_assets.json)
    private static dynamicMap: Map<string, string> = new Map();
    private static isLoaded = false;

    /**
     * 加载外部配置文件
     */
    static async loadConfig(): Promise<void> {
        if (this.isLoaded) return;
        try {
            // 仅在浏览器/运行时环境尝试 fetch
            if (typeof fetch !== 'undefined') {
                // 添加时间戳防止缓存
                const res = await fetch(`/static/pack_assets.json?t=${Date.now()}`);
                if (res.ok) {
                    const json = await res.json();
                    if (json.componentMap) {
                        for (const key in json.componentMap) {
                            this.dynamicMap.set(key, json.componentMap[key]);
                        }
                    }
                    console.log('[AssetResolver] pack_assets.json loaded', this.dynamicMap.size);
                }
            }
        } catch (e) {
            console.warn('[AssetResolver] Failed to load pack_assets.json', e);
        } finally {
            this.isLoaded = true;
        }
    }

    /**
     * 解析组件对应的资源路径
     * @param pageId 页面ID (如 P_1)
     * @param componentId 组件ID (如 P_1_C_2)
     * @returns 资源URL，或者特殊标记 (API_...)，或者 null (无资源/本地内置)
     */
    static resolve(pageId: string, componentId: string): string | null {
        // 0. 优先查动态映射表 (pack_assets.json)
        if (this.dynamicMap.has(componentId)) {
            return this.dynamicMap.get(componentId)!;
        }

        // 1. 查静态映射表
        if (this.explicitMap.has(componentId)) {
            return this.explicitMap.get(componentId)!;
        }

        // 2. 约定推断：
        // 假设资源存放在 /static/images/{Page}/{Component}.png
        // 例如：P_1_C_2 -> /static/images/P_1/P_1_C_2.png

        // 过滤规则：
        // - 容器组件 (Container) 通常没有独立图片，跳过
        // - 文本组件 (Label) 通常没有独立图片，跳过
        // - 按钮组件 (Button) 若是通用UI，通常在本地包，跳过
        // 这里为了演示通用性，我们默认所有 "C_" 组件都尝试解析一个图片
        // 实际项目中可以根据 naming convention 进一步过滤，比如 P_x_C_y_Img 才是图片

        return `/static/images/${pageId}/${componentId}.png`;
    }

    /**
     * 判断是否为需要 API 动态获取的特殊资源
     */
    static isDynamicApiResource(urlOrTag: string): boolean {
        return urlOrTag.startsWith('API_');
    }
}
