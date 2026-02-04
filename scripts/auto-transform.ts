/**
 * 字段编码化全自动实施工具
 * 
 * 功能：
 * 1. 自动检测 API 函数
 * 2. 智能识别需要映射的数据
 * 3. 自动插入 mapToFid 调用
 * 4. 添加日志语句
 * 5. 保持代码格式和注释
 */

import * as fs from 'fs';
import * as path from 'path';

interface TransformResult {
    file: string;
    success: boolean;
    message: string;
    linesAdded: number;
    functionsModified: number;
}

interface ApiFunction {
    name: string;
    startLine: number;
    endLine: number;
    hasAsync: boolean;
    parameterName?: string;
}

class AutoFieldMapperTransformer {
    private results: TransformResult[] = [];

    /**
     * 自动转换单个文件
     */
    async transformFile(filePath: string, pageModule: string, dryRun: boolean = false): Promise<TransformResult> {
        try {
            if (!fs.existsSync(filePath)) {
                return {
                    file: filePath,
                    success: false,
                    message: '文件不存在',
                    linesAdded: 0,
                    functionsModified: 0
                };
            }

            let content = fs.readFileSync(filePath, 'utf-8');
            const originalContent = content;

            // 步骤1: 确保有 FieldMapper 导入
            if (!this.hasFieldMapperImport(content)) {
                content = this.addFieldMapperImport(content);
            }

            // 步骤2: 分析并转换 API 函数
            const transformedContent = this.transformApiFunctions(content, pageModule);

            const linesAdded = transformedContent.split('\n').length - originalContent.split('\n').length;
            const functionsModified = this.countModifiedFunctions(originalContent, transformedContent);

            // 如果没有变化，跳过
            if (transformedContent === content) {
                return {
                    file: filePath,
                    success: true,
                    message: '无需修改',
                    linesAdded: 0,
                    functionsModified: 0
                };
            }

            // 步骤3: 写入文件（如果不是预览模式）
            if (!dryRun) {
                // 备份原文件
                const backupPath = `${filePath}.backup`;
                fs.writeFileSync(backupPath, originalContent, 'utf-8');

                // 写入新内容
                fs.writeFileSync(filePath, transformedContent, 'utf-8');
            }

            return {
                file: filePath,
                success: true,
                message: dryRun ? '预览：将自动添加映射逻辑' : '成功添加映射逻辑',
                linesAdded,
                functionsModified
            };

        } catch (error) {
            return {
                file: filePath,
                success: false,
                message: `错误: ${error instanceof Error ? error.message : String(error)}`,
                linesAdded: 0,
                functionsModified: 0
            };
        }
    }

    /**
     * 检查是否已有 FieldMapper 导入
     */
    private hasFieldMapperImport(content: string): boolean {
        return /import\s+{\s*.*FieldMapper.*}.*from.*FieldMapper/.test(content);
    }

    /**
     * 添加 FieldMapper 导入
     */
    private addFieldMapperImport(content: string): string {
        const lines = content.split('\n');
        let lastImportIndex = -1;

        for (let i = 0; i < lines.length; i++) {
            if (lines[i].trim().startsWith('import ')) {
                lastImportIndex = i;
            }
        }

        const importStatement = "import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';";

        if (lastImportIndex >= 0) {
            lines.splice(lastImportIndex + 1, 0, importStatement);
        } else {
            lines.unshift(importStatement, '');
        }

        return lines.join('\n');
    }

    /**
     * 转换 API 函数
     */
    private transformApiFunctions(content: string, pageModule: string): string {
        const lines = content.split('\n');
        const functions = this.detectApiFunctions(lines);

        // 从后往前处理，避免行号变化
        for (let i = functions.length - 1; i >= 0; i--) {
            const func = functions[i];
            const transformed = this.transformSingleFunction(lines, func, pageModule);

            // 替换函数内容
            lines.splice(func.startLine, func.endLine - func.startLine + 1, ...transformed);
        }

        return lines.join('\n');
    }

    /**
     * 检测 API 函数
     */
    private detectApiFunctions(lines: string[]): ApiFunction[] {
        const functions: ApiFunction[] = [];
        let currentFunction: ApiFunction | null = null;
        let braceCount = 0;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            // 检测函数声明
            const funcMatch = line.match(/export\s+(async\s+)?function\s+(\w+)\s*\(([^)]*)\)/);
            if (funcMatch && !currentFunction) {
                const hasAsync = !!funcMatch[1];
                const funcName = funcMatch[2];
                const params = funcMatch[3];

                // 只处理看起来像 API 函数的
                if (funcName.startsWith('API_') ||
                    funcName.includes('Api') ||
                    funcName.includes('fetch') ||
                    funcName.includes('send') ||
                    funcName.includes('submit') ||
                    funcName.includes('update') ||
                    funcName.includes('create')) {

                    currentFunction = {
                        name: funcName,
                        startLine: i,
                        endLine: -1,
                        hasAsync,
                        parameterName: this.extractFirstParam(params)
                    };
                }
            }

            // 追踪大括号
            if (currentFunction) {
                braceCount += (line.match(/{/g) || []).length;
                braceCount -= (line.match(/}/g) || []).length;

                if (braceCount === 0 && line.includes('}')) {
                    currentFunction.endLine = i;
                    functions.push(currentFunction);
                    currentFunction = null;
                }
            }
        }

        return functions;
    }

    /**
     * 提取第一个参数名
     */
    private extractFirstParam(params: string): string | undefined {
        const trimmed = params.trim();
        if (!trimmed) return undefined;

        const firstParam = trimmed.split(',')[0].trim();
        const match = firstParam.match(/(\w+)\s*:/);
        return match ? match[1] : firstParam;
    }

    /**
     * 转换单个函数
     */
    private transformSingleFunction(lines: string[], func: ApiFunction, pageModule: string): string[] {
        const functionLines = lines.slice(func.startLine, func.endLine + 1);

        // 检查是否已经有 mapToFid
        const functionContent = functionLines.join('\n');
        if (functionContent.includes('mapToFid')) {
            return functionLines; // 已转换，跳过
        }

        // 查找函数体开始位置（第一个 { 之后）
        let bodyStartIndex = -1;
        for (let i = 0; i < functionLines.length; i++) {
            if (functionLines[i].includes('{')) {
                bodyStartIndex = i;
                break;
            }
        }

        if (bodyStartIndex === -1) {
            return functionLines; // 找不到函数体
        }

        // 检测函数内是否有数据对象需要映射
        const mappingCode = this.generateMappingCode(functionLines, pageModule, func.parameterName);

        if (!mappingCode) {
            return functionLines; // 没有需要映射的内容
        }

        // 在函数体开始处插入映射代码
        const indent = this.detectIndent(functionLines[bodyStartIndex + 1] || '  ');
        const mappingLines = mappingCode.split('\n').map(line =>
            line ? indent + line : line
        );

        functionLines.splice(bodyStartIndex + 1, 0, ...mappingLines, '');

        return functionLines;
    }

    /**
     * 生成映射代码
     */
    private generateMappingCode(functionLines: string[], pageModule: string, paramName?: string): string | null {
        const content = functionLines.join('\n');

        // 策略1: 查找明确的数据准备模式
        const dataPatterns = [
            /const\s+(\w+)\s*=\s*{/,  // const data = {
            /const\s+payload\s*=\s*{/, // const payload = {
            /const\s+body\s*=\s*{/,    // const body = {
        ];

        for (const pattern of dataPatterns) {
            const match = content.match(pattern);
            if (match && !content.includes('mapToFid')) {
                const varName = match[1] || 'data';
                return this.createMappingTemplate(varName, pageModule);
            }
        }

        // 策略2: 如果有参数，创建映射
        if (paramName && !content.includes('mapToFid')) {
            return this.createParamMappingTemplate(paramName, pageModule);
        }

        return null;
    }

    /**
     * 创建映射模板（针对已有数据对象）
     */
    private createMappingTemplate(dataVarName: string, pageModule: string): string {
        return `
// [字段编码化] 自动添加的映射逻辑
const ${dataVarName}_original = ${dataVarName};
const ${dataVarName}_mapped = mapToFid(${dataVarName}_original, FieldMapper.${pageModule});
console.log('[${pageModule}] 字段映射前:', ${dataVarName}_original);
console.log('[${pageModule}] 字段映射后:', ${dataVarName}_mapped);
const ${dataVarName} = ${dataVarName}_mapped;
`.trim();
    }

    /**
     * 创建参数映射模板
     */
    private createParamMappingTemplate(paramName: string, pageModule: string): string {
        return `
// [字段编码化] 自动添加的映射逻辑
const mappedPayload = mapToFid(${paramName}, FieldMapper.${pageModule});
console.log('[${pageModule}] Transmitting Payload (FID Mapped):', mappedPayload);
`.trim();
    }

    /**
     * 检测缩进
     */
    private detectIndent(line: string): string {
        const match = line.match(/^(\s+)/);
        return match ? match[1] : '  ';
    }

    /**
     * 统计修改的函数数量
     */
    private countModifiedFunctions(original: string, transformed: string): number {
        const originalMaps = (original.match(/mapToFid/g) || []).length;
        const transformedMaps = (transformed.match(/mapToFid/g) || []).length;
        return transformedMaps - originalMaps;
    }

    /**
     * 批量转换文件
     */
    async transformFiles(files: Array<{ path: string, module: string }>, dryRun: boolean = false): Promise<TransformResult[]> {
        this.results = [];

        for (const file of files) {
            const result = await this.transformFile(file.path, file.module, dryRun);
            this.results.push(result);
        }

        return this.results;
    }

    /**
     * 生成报告
     */
    generateReport(): string {
        const total = this.results.length;
        const success = this.results.filter(r => r.success).length;
        const modified = this.results.filter(r => r.functionsModified > 0).length;
        const totalFunctions = this.results.reduce((sum, r) => sum + r.functionsModified, 0);
        const totalLines = this.results.reduce((sum, r) => sum + r.linesAdded, 0);

        let report = '\n========================================\n';
        report += '     全自动字段编码化转换报告\n';
        report += '========================================\n\n';

        report += `📊 总体统计:\n`;
        report += `   处理文件数: ${total}\n`;
        report += `   ✅ 成功: ${success}\n`;
        report += `   📝 已修改: ${modified}\n`;
        report += `   🔧 转换函数数: ${totalFunctions}\n`;
        report += `   ➕ 新增代码行: ${totalLines}\n\n`;

        report += `详细结果:\n`;
        this.results.forEach((result, index) => {
            if (result.functionsModified > 0) {
                report += `${index + 1}. ${path.basename(result.file)}\n`;
                report += `   ✅ ${result.message}\n`;
                report += `   📝 修改 ${result.functionsModified} 个函数\n`;
                report += `   ➕ 新增 ${result.linesAdded} 行代码\n\n`;
            }
        });

        return report;
    }
}

// ============ 主程序 ============

async function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const targetDir = args.find(arg => !arg.startsWith('--')) || '../U3_api';

    console.log('🤖 全自动字段编码化转换工具\n');
    console.log(`目标目录: ${targetDir}`);
    console.log(`模式: ${dryRun ? '⚠️  预览模式（不修改文件）' : '✅ 执行模式（将修改文件）'}\n`);

    // 扫描文件
    const filesToProcess: Array<{ path: string, module: string }> = [];

    function scanDirectory(dir: string) {
        const fullPath = path.resolve(dir);
        if (!fs.existsSync(fullPath)) {
            console.error(`❌ 目录不存在: ${fullPath}`);
            return;
        }

        const files = fs.readdirSync(fullPath);
        files.forEach(file => {
            const filePath = path.join(fullPath, file);
            const stat = fs.statSync(filePath);

            if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
                scanDirectory(filePath);
            } else if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
                // 提取页面模块名
                const moduleMatch = filePath.match(/[/\\](P_\d+|P_99)[/\\]/);
                const module = moduleMatch ? moduleMatch[1] : 'Unknown';

                if (module !== 'Unknown') {
                    filesToProcess.push({ path: filePath, module });
                }
            }
        });
    }

    scanDirectory(targetDir);

    console.log(`📁 找到 ${filesToProcess.length} 个文件待处理\n`);

    if (!dryRun) {
        console.log('⚠️  即将修改文件！按 Ctrl+C 取消，或等待 3 秒自动继续...\n');
        await new Promise(resolve => setTimeout(resolve, 3000));
    }

    // 执行转换
    const transformer = new AutoFieldMapperTransformer();
    await transformer.transformFiles(filesToProcess, dryRun);

    // 显示报告
    const report = transformer.generateReport();
    console.log(report);

    if (dryRun) {
        console.log('💡 提示: 使用不带 --dry-run 参数运行以实际修改文件\n');
        console.log('示例: npm run auto-transform');
    } else {
        console.log('✅ 转换完成！备份文件已保存为 *.backup\n');
        console.log('💡 建议: 使用 Git 查看变更，确认无误后提交');
    }
}

// 执行
if (require.main === module) {
    main().catch(console.error);
}

export { AutoFieldMapperTransformer, TransformResult };
