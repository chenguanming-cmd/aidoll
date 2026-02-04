// Performance Monitor
// 监控关键性能指标，确保满足验收标准

export interface PerformanceMetric {
    label: string;
    startTime: number;
    endTime?: number;
    duration?: number;
    threshold?: number; // 阈值（毫秒）
}

/**
 * 性能监控器
 */
export class PerformanceMonitor {
    private metrics: Map<string, PerformanceMetric> = new Map();
    private enabled: boolean = true;

    /**
     * 开始计时
     * @param label 性能指标标签
     * @param threshold 性能阈值（毫秒），超过则警告
     */
    start(label: string, threshold?: number): void {
        if (!this.enabled) return;

        this.metrics.set(label, {
            label,
            startTime: performance.now(),
            threshold,
        });
        console.log(`[PerfMonitor] ⏱️ Started: ${label}`);
    }

    /**
     * 结束计时并记录
     * @param label 性能指标标签
     */
    end(label: string): number {
        if (!this.enabled) return 0;

        const metric = this.metrics.get(label);
        if (!metric) {
            console.warn(`[PerfMonitor] No start time found for: ${label}`);
            return 0;
        }

        metric.endTime = performance.now();
        metric.duration = metric.endTime - metric.startTime;

        // 检查是否超过阈值
        if (metric.threshold && metric.duration > metric.threshold) {
            console.warn(
                `[PerfMonitor] ⚠️ ${label} EXCEEDED threshold: ${metric.duration.toFixed(2)}ms > ${metric.threshold}ms`
            );
        } else {
            console.log(
                `[PerfMonitor] ✅ ${label} completed: ${metric.duration.toFixed(2)}ms${metric.threshold ? ` (threshold: ${metric.threshold}ms)` : ''
                }`
            );
        }

        return metric.duration;
    }

    /**
     * 获取单个指标
     */
    getMetric(label: string): PerformanceMetric | undefined {
        return this.metrics.get(label);
    }

    /**
     * 获取所有指标
     */
    getAllMetrics(): PerformanceMetric[] {
        return Array.from(this.metrics.values());
    }

    /**
     * 生成性能报告
     */
    generateReport(): string {
        const metrics = this.getAllMetrics().filter(m => m.duration !== undefined);

        if (metrics.length === 0) {
            return 'No performance metrics recorded.';
        }

        let report = '\n╔══════════════════════════════════════════════════════════╗\n';
        report += '║            Performance Metrics Report                   ║\n';
        report += '╚══════════════════════════════════════════════════════════╝\n\n';

        metrics.forEach(metric => {
            const status = metric.threshold && metric.duration! > metric.threshold ? '❌ FAIL' : '✅ PASS';
            const thresholdText = metric.threshold ? ` (threshold: ${metric.threshold}ms)` : '';
            report += `${status} ${metric.label}: ${metric.duration!.toFixed(2)}ms${thresholdText}\n`;
        });

        // 计算总体统计
        const totalDuration = metrics.reduce((sum, m) => sum + (m.duration || 0), 0);
        const avgDuration = totalDuration / metrics.length;
        const maxDuration = Math.max(...metrics.map(m => m.duration || 0));

        report += '\n─────────────────────────────────────────────────────────\n';
        report += `Total: ${totalDuration.toFixed(2)}ms | `;
        report += `Avg: ${avgDuration.toFixed(2)}ms | `;
        report += `Max: ${maxDuration.toFixed(2)}ms\n`;
        report += '─────────────────────────────────────────────────────────\n';

        return report;
    }

    /**
     * 清空所有指标
     */
    clear(): void {
        this.metrics.clear();
        console.log('[PerfMonitor] All metrics cleared');
    }

    /**
     * 启用/禁用监控
     */
    setEnabled(enabled: boolean): void {
        this.enabled = enabled;
        console.log(`[PerfMonitor] Monitoring ${enabled ? 'enabled' : 'disabled'}`);
    }
}

// 导出单例
export const perfMonitor = new PerformanceMonitor();
