/**
 * 字段编码化实施工具 - API文件扫描器
 * 
 * 功能：
 * 1. 扫描所有 U3_api 文件
 * 2. 检测是否已使用 FieldMapper
 * 3. 生成需要更新的文件清单
 */

import * as fs from 'fs';
import * as path from 'path';

interface ScanResult {
    file: string;
    relativePath: string;
    hasFieldMapper: boolean;
    hasMapToFid: boolean;
    pageModule: string;
    status: 'completed' | 'partial' | 'not-started';
}

class FieldMapperScanner {
    private results: ScanResult[] = [];
    private projectRoot: string;

    constructor(projectRoot: string) {
        this.projectRoot = projectRoot;
    }

    /**
     * 扫描指定目录下的所有 TypeScript 文件
     */
    scan(directory: string): void {
        this.results = [];
        this.walkDirectory(directory);
    }

    /**
     * 递归遍历目录
     */
    private walkDirectory(currentPath: string): void {
        if (!fs.existsSync(currentPath)) {
            console.error(`路径不存在: ${currentPath}`);
            return;
        }

        const files = fs.readdirSync(currentPath);

        files.forEach(file => {
            const filePath = path.join(currentPath, file);
            const stat = fs.statSync(filePath);

            if (stat.isDirectory()) {
                // 跳过 node_modules 等目录
                if (!file.startsWith('.') && file !== 'node_modules') {
                    this.walkDirectory(filePath);
                }
            } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
                this.analyzeFile(filePath);
            }
        });
    }

    /**
     * 分析单个文件
     */
    private analyzeFile(filePath: string): void {
        const content = fs.readFileSync(filePath, 'utf-8');
        const relativePath = path.relative(this.projectRoot, filePath);

        // 提取页面模块名（例如：P_0, P_1, P_13 等）
        const pageMatch = relativePath.match(/[/\\](P_\d+|P_99)[/\\]/);
        const pageModule = pageMatch ? pageMatch[1] : 'Unknown';

        const hasFieldMapper = content.includes('FieldMapper');
        const hasMapToFid = content.includes('mapToFid');

        let status: 'completed' | 'partial' | 'not-started';
        if (hasFieldMapper && hasMapToFid) {
            status = 'completed';
        } else if (hasFieldMapper || hasMapToFid) {
            status = 'partial';
        } else {
            status = 'not-started';
        }

        this.results.push({
            file: filePath,
            relativePath,
            hasFieldMapper,
            hasMapToFid,
            pageModule,
            status
        });
    }

    /**
     * 获取扫描结果
     */
    getResults(): ScanResult[] {
        return this.results;
    }

    /**
     * 生成统计报告
     */
    generateReport(): string {
        const total = this.results.length;
        const completed = this.results.filter(r => r.status === 'completed').length;
        const partial = this.results.filter(r => r.status === 'partial').length;
        const notStarted = this.results.filter(r => r.status === 'not-started').length;

        // 按页面模块分组
        const byModule = this.groupByModule();

        let report = '\n========================================\n';
        report += '     字段编码化实施状态报告\n';
        report += '========================================\n\n';

        report += `📊 总体统计:\n`;
        report += `   总文件数: ${total}\n`;
        report += `   ✅ 已完成: ${completed} (${((completed / total) * 100).toFixed(1)}%)\n`;
        report += `   ⚠️  部分完成: ${partial} (${((partial / total) * 100).toFixed(1)}%)\n`;
        report += `   ❌ 未开始: ${notStarted} (${((notStarted / total) * 100).toFixed(1)}%)\n\n`;

        report += `📁 按页面模块统计:\n\n`;

        Object.keys(byModule).sort().forEach(module => {
            const files = byModule[module];
            const moduleCompleted = files.filter(f => f.status === 'completed').length;
            const moduleTotal = files.length;
            const percentage = ((moduleCompleted / moduleTotal) * 100).toFixed(0);

            const icon = moduleCompleted === moduleTotal ? '✅' :
                moduleCompleted > 0 ? '⚠️' : '❌';

            report += `   ${icon} ${module}: ${moduleCompleted}/${moduleTotal} (${percentage}%)\n`;
        });

        report += '\n========================================\n';
        report += '需要更新的文件列表:\n';
        report += '========================================\n\n';

        const needsUpdate = this.results.filter(r => r.status !== 'completed');
        if (needsUpdate.length === 0) {
            report += '🎉 所有文件都已完成编码化！\n';
        } else {
            needsUpdate.forEach((result, index) => {
                report += `${index + 1}. [${result.pageModule}] ${result.relativePath}\n`;
                report += `   状态: ${result.status === 'partial' ? '部分完成' : '未开始'}\n`;
                if (result.hasFieldMapper && !result.hasMapToFid) {
                    report += `   提示: 已导入 FieldMapper，但未使用 mapToFid\n`;
                } else if (!result.hasFieldMapper && result.hasMapToFid) {
                    report += `   提示: 使用了 mapToFid，但未导入 FieldMapper\n`;
                }
                report += '\n';
            });
        }

        return report;
    }

    /**
     * 按模块分组
     */
    private groupByModule(): Record<string, ScanResult[]> {
        const grouped: Record<string, ScanResult[]> = {};

        this.results.forEach(result => {
            if (!grouped[result.pageModule]) {
                grouped[result.pageModule] = [];
            }
            grouped[result.pageModule].push(result);
        });

        return grouped;
    }

    /**
     * 导出为 JSON
     */
    exportToJSON(outputPath: string): void {
        const data = {
            scanTime: new Date().toISOString(),
            summary: {
                total: this.results.length,
                completed: this.results.filter(r => r.status === 'completed').length,
                partial: this.results.filter(r => r.status === 'partial').length,
                notStarted: this.results.filter(r => r.status === 'not-started').length
            },
            results: this.results
        };

        fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf-8');
        console.log(`✅ 扫描结果已导出到: ${outputPath}`);
    }
}

// ============ 主程序 ============

function main() {
    const projectRoot = process.cwd();
    const u3ApiPath = path.join(projectRoot, 'U3_api');

    console.log('🔍 开始扫描 U3_api 目录...\n');
    console.log(`项目根目录: ${projectRoot}`);
    console.log(`扫描目录: ${u3ApiPath}\n`);

    const scanner = new FieldMapperScanner(projectRoot);
    scanner.scan(u3ApiPath);

    const report = scanner.generateReport();
    console.log(report);

    // 导出JSON报告
    const outputPath = path.join(projectRoot, 'field-mapper-scan-result.json');
    scanner.exportToJSON(outputPath);
}

// 执行
if (require.main === module) {
    main();
}

export { FieldMapperScanner, ScanResult };
