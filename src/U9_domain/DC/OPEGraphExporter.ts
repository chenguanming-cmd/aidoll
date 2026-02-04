import beatDispatchMap from '@/U8_config/T03_BeatDispatchMap';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';

export class OPEGraphExporter {
    /**
     * 生成 Mermaid 格式的拓扑图字符串
     * @returns Mermaid graph definition string
     */
    static exportMermaid(): string {
        const snapshotStore = useStorySnapshotStore();
        const currentScript = snapshotStore.currentScript;
        const unlockMap = snapshotStore.unlock_map || {};

        let mermaid = 'graph TD\n';

        // 1. 定义样式类
        mermaid += '    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px;\n';
        mermaid += '    classDef current fill:#ffcccc,stroke:#ff0000,stroke-width:4px;\n'; // 当前节点高亮
        mermaid += '    classDef locked fill:#eeeeee,stroke:#999,stroke-dasharray: 5 5;\n'; // 锁定节点灰显
        mermaid += '    classDef unlocked fill:#e6f3ff,stroke:#0066cc;\n'; // 已解锁节点蓝显

        // 2. 遍历 beatDispatchMap 生成节点和连线
        const nodes = new Set<string>();
        const edges: string[] = [];

        for (const [key, route] of Object.entries(beatDispatchMap)) {
            // key 格式: A08_TASK 或 A0800000608
            // 简单解析源节点 (这里简化处理，实际可能需要更复杂的解析)
            let sourceId = key.split('_')[0];
            if (key.length > 10) {
                // 如果是长ID (A0800000608)，取前3位作为源节点 (A08)
                sourceId = key.substring(0, 3);
            }

            const r = route as any; // 临时规避类型问题，实际应引入 BeatDispatchRoute 类型
            const targetId = r.target_script_id;
            const label = r.description || r.pack_id;

            nodes.add(sourceId);
            nodes.add(targetId);

            // 生成连线: Source -->|Label| Target
            // 注意: Mermaid ID 不支持特殊字符，需清洗
            const safeSource = this.sanitize(sourceId);
            const safeTarget = this.sanitize(targetId);
            edges.push(`    ${safeSource} -->|"${label}"| ${safeTarget}`);
        }

        // 3. 生成节点定义并应用样式
        nodes.forEach(nodeId => {
            const safeId = this.sanitize(nodeId);
            let styleClass = 'default';

            // 判断状态
            if (currentScript && (currentScript === nodeId || currentScript.startsWith(nodeId))) {
                styleClass = 'current';
            } else if (unlockMap[nodeId]) {
                styleClass = 'unlocked';
            } else if (this.isLocked(nodeId, unlockMap)) {
                styleClass = 'locked';
            }

            // 添加节点定义 (带标签)
            // 如果是锁定状态，添加锁图标 (🔒)
            let nodeLabel = nodeId;
            if (styleClass === 'locked') {
                nodeLabel = `🔒 ${nodeId}`;
            }

            mermaid += `    ${safeId}["${nodeLabel}"]:::${styleClass}\n`;
        });

        // 4. 添加连线
        edges.forEach(edge => {
            mermaid += edge + '\n';
        });

        return mermaid;
    }

    private static sanitize(id: string): string {
        return id.replace(/[^a-zA-Z0-9]/g, '_');
    }

    private static isLocked(nodeId: string, unlockMap: Record<string, boolean>): boolean {
        // 简单逻辑：如果不在 unlockMap 中且不是初始节点，则视为锁定
        // 这里需要根据实际业务调整，比如 S09, S16 默认为锁
        const lockedByDefault = ['S09', 'S16', 'S31'];
        if (lockedByDefault.some(prefix => nodeId.startsWith(prefix))) {
            return !unlockMap[nodeId];
        }
        return false; // 其他默认视为非锁定 (或由 default 样式处理)
    }
}
