/**
 * 字段编码化实施工具 - 自动添加 FieldMapper 导入
 * 
 * 功能：
 * 1. 自动检测文件是否需要添加 FieldMapper 导入
 * 2. 在合适位置插入导入语句
 * 3. 支持批量处理
 */

import * as fs from 'fs';
import * as path from 'path';

interface ImportResult {
    file: string;
    success: boolean;
    message: string;
    alreadyExists?: boolean;
}

class FieldMapperImporter {
    private results: ImportResult[] = [];

    /**
     * 为单个文件添加 FieldMapper 导入
     */
    addImportToFile(filePath: string, dryRun: boolean = false): ImportResult {
        try {
            if (!fs.existsSync(filePath)) {
                return {
                    file: filePath,
                    success: false,
                    message: '文件不存在'
                };
            }

            let content = fs.readFileSync(filePath, 'utf-8');

            // 检查是否已有导入
            if (this.hasFieldMapperImport(content)) {
                return {
                    file: filePath,
                    success: true,
                    message: 'FieldMapper 导入已存在',
                    alreadyExists: true
                };
            }

            // 生成新内容
            const newContent = this.insertImport(content);

            if (!dryRun) {
                // 写入文件
                fs.writeFileSync(filePath, newContent, 'utf-8');
            }

            return {
                file: filePath,
                success: true,
                message: dryRun ? '预览：将添加 FieldMapper 导入' : '成功添加 FieldMapper 导入'
            };

        } catch (error) {
            return {
                file: filePath,
                success: false,
                message: `错误: ${error instanceof Error ? error.message : String(error)}`
            };
        }
    }

    /**
     * 批量处理文件
     */
    addImportToFiles(filePaths: string[], dryRun: boolean = false): ImportResult[] {
        this.results = [];

        filePaths.forEach(filePath => {
            const result = this.addImportToFile(filePath, dryRun);
            this.results.push(result);
        });

        return this.results;
    }

    /**
     * 检查是否已有 FieldMapper 导入
     */
    private hasFieldMapperImport(content: string): boolean {
        // 检查多种可能的导入形式
        const patterns = [
            /import\s+{\s*FieldMapper/,
            /import\s+{\s*mapToFid/,
            /from\s+['"]@\/U7_utils\/FieldMapper['"]/
        ];

        return patterns.some(pattern => pattern.test(content));
    }

    /**
     * 在合适位置插入导入语句
     */
    private insertImport(content: string): string {
        const importStatement = "import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';";
        const lines = content.split('\n');

        // 策略1: 查找最后一个 import 语句
        let lastImportIndex = -1;
        let inMultiLineComment = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // 处理多行注释
            if (line.includes('/*')) inMultiLineComment = true;
            if (line.includes('*/')) inMultiLineComment = false;

            // 跳过注释行
            if (inMultiLineComment || line.startsWith('//')) {
                continue;
            }

            if (line.startsWith('import ')) {
                lastImportIndex = i;
            }
        }

        // 如果找到了 import 语句，在其后插入
        if (lastImportIndex >= 0) {
            lines.splice(lastImportIndex + 1, 0, importStatement);
            return lines.join('\n');
        }

        // 策略2: 如果没有 import，在文件开头插入（跳过注释）
        let insertIndex = 0;
        inMultiLineComment = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            if (line.includes('/*')) inMultiLineComment = true;
            if (line.includes('*/')) {
                inMultiLineComment = false;
                insertIndex = i + 1;
                continue;
            }

            if (!inMultiLineComment && line && !line.startsWith('//')) {
                insertIndex = i;
                break;
            }
        }

        lines.splice(insertIndex, 0, importStatement, '');
        return lines.join('\n');
    }

    /**
     * 生成报告
     */
    generateReport(): string {
        const total = this.results.length;
        const success = this.results.filter(r => r.success).length;
        const alreadyExists = this.results.filter(r => r.alreadyExists).length;
        const added = success - alreadyExists;
        const failed = total - success;

        let report = '\n========================================\n';
        report += '     FieldMapper 导入添加报告\n';
        report += '========================================\n\n';

        report += `📊 总体统计:\n`;
        report += `   处理文件数: ${total}\n`;
        report += `   ✅ 成功: ${success}\n`;
        report += `   📝 新添加: ${added}\n`;
        report += `   ℹ️  已存在: ${alreadyExists}\n`;
        report += `   ❌ 失败: ${failed}\n\n`;

        if (failed > 0) {
            report += '失败的文件:\n';
            this.results
                .filter(r => !r.success)
                .forEach((result, index) => {
                    report += `${index + 1}. ${result.file}\n`;
                    report += `   原因: ${result.message}\n\n`;
                });
        }

        return report;
    }
}

// ============ 主程序 ============

function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const targetDir = args.find(arg => !arg.startsWith('--')) || './U3_api';

    console.log('🔧 FieldMapper 导入添加工具\n');
    console.log(`目标目录: ${targetDir}`);
    console.log(`模式: ${dryRun ? '预览模式（不修改文件）' : '执行模式'}\n`);

    // 扫描需要处理的文件
    const filesToProcess: string[] = [];

    function scanDirectory(dir: string) {
        if (!fs.existsSync(dir)) {
            console.error(`❌ 目录不存在: ${dir}`);
            return;
        }

        const files = fs.readdirSync(dir);
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);

            if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
                scanDirectory(filePath);
            } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
                filesToProcess.push(filePath);
            }
        });
    }

    scanDirectory(path.resolve(targetDir));

    console.log(`📁 找到 ${filesToProcess.length} 个 TypeScript 文件\n`);

    // 处理文件
    const importer = new FieldMapperImporter();
    importer.addImportToFiles(filesToProcess, dryRun);

    // 显示报告
    const report = importer.generateReport();
    console.log(report);

    if (dryRun) {
        console.log('💡 提示: 使用不带 --dry-run 参数运行以实际修改文件');
    }
}

// 执行
if (require.main === module) {
    main();
}

export { FieldMapperImporter, ImportResult };
