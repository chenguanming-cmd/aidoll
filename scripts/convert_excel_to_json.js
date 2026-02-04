/**
 * =============================================================================
 * 剧情配置生成脚本 (最终修正版 - ID 自动兼容模式 - 修复分包覆盖Bug)
 * =============================================================================
 * * 功能:
 * 1. 读取 A01_Story_lines 中的所有台词.xlsx文件。
 * 2. 读取 A06_Configuration_table 中的所有配置文件。
 * 3. 读取 A06_Configuration_table 中的分包配置文件 (A06_08_2)。
 * 4. 整合所有数据，为剧情行生成 EventType。
 * 5. 将章节按分包ID进行归类标记。
 * 6. 输出 U8_config/character_config.json 和 U8_config/story_data.json。
 *
 * 运行:
 * node scripts/convert_excel_to_json.js
 *
 *
 * 修复内容:
 * 1. [路径] 自动识别 static/A06 或 static/A6。
 * 2. [逻辑] 实现 ID 自动截取兼容：
 * 分包表中的 "A0100000000" 会自动映射为 "A01" 和 "A010000"，
 * 确保 story_data 生成的简写 ID 能成功匹配到分包数据。
 * 3. [调试] 保留了详细的匹配诊断日志。
 * 4. [严重Bug修复] 修复了支线ID (如A0803xx) 会覆盖主线简写ID (A08) 映射，导致分包归属错误的问题。
 *
 * =============================================================================
 */
const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');

// --- 1. 路径定义 ---
const CONFIG_TABLE_PATH = path.join(__dirname, '..', 'static', 'A06_Configuration_table');
const SUBPACKAGE_DIR_PATH = path.join(__dirname, '..', 'static', 'A06'); 
const LINES_PATH = path.join(__dirname, '..', 'static', 'A01_Story_lines');
const OUTPUT_PATH = path.join(__dirname, '..', 'U8_config');

// --- 2. 辅助函数 ---
function readXlsxFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            return null;
        }
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        return xlsx.utils.sheet_to_json(sheet);
    } catch (error) {
        console.error(`❌ 读取 XLSX 文件失败: ${filePath}`, error);
        throw error;
    }
}

// --- 3. JSON 生成函数 ---

function generateCharacterConfig() {
    console.log('⚙️  正在生成 character_config.json...');
    const filePath = path.join(CONFIG_TABLE_PATH, 'Role_binding_component.xlsx');
    const data = readXlsxFile(filePath);
    
    if (!data) {
        console.error(`❌ 错误: 找不到角色配置文件 ${filePath}`);
        return;
    }

    const characterConfig = {};
    data.forEach(row => {
        const roleId = row['角色编号'];
        if (!roleId || String(roleId).trim() === '') return;
        characterConfig[String(roleId)] = {
            name: row['角色姓名'],
            type: row['角色定位'],
            components: {
                container: row['容器前端组件编号'],
                nameDisplay: row['姓名前端组件编号'],
                dialogueBubble: row['台词内容前端组件编号'],
                emotionImage: row['表情图片前端组件编号'],
                dialogueButton: row['台词按钮前端组件编号'],
            }
        };
    });
    characterConfig['narrator'] = { name: '旁白', type: 'narrator', components: { dialogueBubble: 'P_3_C_12' }};
    fs.writeFileSync(path.join(OUTPUT_PATH, 'character_config.json'), JSON.stringify(characterConfig, null, 2));
    console.log(`✅ character_config.json 已成功生成。`);
}

function generateStoryData() {
    console.log('⚙️  正在生成 story_data.json (含分包信息)...');

    const beatsData = readXlsxFile(path.join(CONFIG_TABLE_PATH, 'Beats_binding_data.xlsx')) || [];
    const linsData = readXlsxFile(path.join(CONFIG_TABLE_PATH, 'Lins_binding_data.xlsx')) || [];
    const optionsData = readXlsxFile(path.join(CONFIG_TABLE_PATH, 'Option_binding_data.xlsx')) || [];
    const plotQuestionsData = readXlsxFile(path.join(CONFIG_TABLE_PATH, 'Plot_question.xlsx')) || [];
    
    // --- 1. 智能查找分包文件 ---
    let subpackageData = [];
    let actualSubpackagePath = SUBPACKAGE_DIR_PATH;

    // 自动纠错路径: 如果 A06 不存在但 A6 存在
    if (!fs.existsSync(SUBPACKAGE_DIR_PATH)) {
        const altPath = path.join(__dirname, '..', 'static', 'A6');
        if (fs.existsSync(altPath)) {
            console.log(`⚠️ 提示: 自动切换到 static/A6 目录查找...`);
            actualSubpackagePath = altPath;
        }
    }

    // 查找文件
    if (fs.existsSync(actualSubpackagePath)) {
        const files = fs.readdirSync(actualSubpackagePath);
        // 查找包含 A06_08_2 的文件，忽略临时文件(~)
        const targetFile = files.find(f => f.includes('A06_08_2') && !f.startsWith('~'));
        
        if (targetFile) {
            const fullPath = path.join(actualSubpackagePath, targetFile);
            console.log(`📂 读取分包文件: ${fullPath}`);
            subpackageData = readXlsxFile(fullPath) || [];
        } else {
            console.warn(`⚠️ 警告: 在 ${actualSubpackagePath} 下未找到包含 "A06_08_2" 的文件`);
        }
    } else {
        console.warn(`❌ 错误: 找不到分包文件夹 (checked A06 and A6)`);
    }

    // --- 2. 构建分包 Map (关键修复：多重ID兼容 + 防止支线覆盖主线) ---
    const subpackageMap = new Map();
    if (subpackageData.length > 0) {
        subpackageData.forEach(item => {
            // 获取原始数据
            const rawChapId = String(item['章节编号'] || item['Chapter ID'] || '').trim();
            const packId = String(item['分包编号'] || item['剧情包编号'] || item['Subpackage ID'] || '').trim();

            if (rawChapId && packId) {
                // 策略：为了保证匹配成功，我们将 ID 的不同长度变体都存进去
                
                // 1. 存原始完整 ID (例如 A0100000000)
                subpackageMap.set(rawChapId, packId);

                // 2. [BUG修复重点] 存前3位 (例如 A01) - 适配主线章节
                // 只有当 ID 后续位全为 0 时（即它是根章节 A0800000...），才允许定义简写 ID A08
                // 防止 A080301... 覆盖 A08 的映射
                if (rawChapId.length >= 3) {
                    const shortId = rawChapId.substring(0, 3);
                    const suffix = rawChapId.substring(3);
                    // 正则检查：如果剩余部分为空字符串或全为0，则认为是主线根ID
                    if (/^0*$/.test(suffix)) {
                         subpackageMap.set(shortId, packId);
                    }
                }

                // 3. 存前7位 (例如 A080101) - 适配支线章节
                if (rawChapId.length >= 7) {
                    subpackageMap.set(rawChapId.substring(0, 7), packId);
                }
            }
        });
        console.log(`📦 已加载分包配置，生成了 ${subpackageMap.size} 条索引规则 (含自动简写映射与防覆盖保护)。`);
        // 打印前几个 Key 确认是否包含 A01, A02 等
        const keys = Array.from(subpackageMap.keys());
        const sampleKeys = keys.filter(k => k.length === 3).slice(0, 3);
        console.log(`   (调试) 简写ID示例: [${sampleKeys.join(', ')}] ...`);
    }

    // --- 3. 读取台词 ---
    const allLines = [];
    const lineFiles = fs.readdirSync(LINES_PATH).filter(f => f.endsWith('.xlsx') && !f.startsWith('~'));
    for (const file of lineFiles) {
        const lines = readXlsxFile(path.join(LINES_PATH, file));
        if (lines) allLines.push(...lines);
    }
    allLines.sort((a, b) => String(a['台词序号'] || '').localeCompare(String(b['台词序号'] || '')));

    // 数据映射准备
    const linsMap = new Map(linsData.map(item => [String(item['台词编号']).trim(), item]));
    const plotQuestionMap = new Map(plotQuestionsData.map(item => [String(item['节拍序号(Beat No.)']).trim(), item]));

    // --- 4. 生成 Chapters ---
    let debugLogCount = 0; 

    const chapters = beatsData.map(row => {
        const beatId = String(row['节拍编号']).trim();
        const chapterName = row['章节名称'] || '';
        
        // 之前的逻辑：支线取前7位，主线取前3位
        const chapterId = chapterName.includes('支线') ? beatId.substring(0, 7) : beatId.substring(0, 3);
        const cleanChapterId = chapterId.trim();
        const finalTitle = `${chapterName}（${cleanChapterId}）`;

        // 查找分包ID (由于上面做了多重映射，这里直接查简写ID也能查到了)
        let subpackageId = subpackageMap.get(cleanChapterId);

        if (!subpackageId) {
            subpackageId = 'default_package';
            // 仅打印少量错误日志
            if (debugLogCount < 3 && subpackageMap.size > 0) {
                console.warn(`⚠️ 匹配失败: 代码生成的ID "${cleanChapterId}" 在映射表中未找到。`);
                debugLogCount++;
            }
        }

        return {
            id: cleanChapterId,
            title: finalTitle,
            componentId: row['前端组件编号'],
            backgroundMusic: `static/A02_Music/${cleanChapterId}.mp3`,
            subpackageId: subpackageId
        };
    });
    
    // --- 5. 生成 Story (保持不变) ---
    const optionTriggers = {};
    optionsData.forEach(item => {
        const triggerId = String(item['台词编号']).trim();
        if (triggerId && item['前端问题组件编号']) {
            optionTriggers[triggerId] = {
                lineId: triggerId,
                EventType: (item['前端问题组件编号'] && String(item['前端问题组件编号']).trim() !== '/') ? 'D1_4_BranchingNode' : 'D1_2_PlayerChoice',
                text: '', options: []
            };
        }
    });
    optionsData.forEach(item => {
        const optionLineId = String(item['台词编号']).trim();
        if (optionLineId && item['前端选项组件编号']) {
            const triggerId = Object.keys(optionTriggers).find(id => optionLineId.startsWith(id.substring(0, 9)));
            if (triggerId && optionTriggers[triggerId]) {
                optionTriggers[triggerId].options.push({
                    lineId: optionLineId, jumpsTo: item['触发跳转至分镜'], text: ''
                });
            }
        }
    });

    const story = {};
    const processedOptionLines = new Set();

    Object.values(optionTriggers).forEach(trigger => {
        const triggerLineData = allLines.find(line => String(line['台词序号']).trim() === trigger.lineId);
        if (triggerLineData) trigger.text = `${triggerLineData['台词内容']}（${trigger.lineId}）`;
        
        trigger.options.forEach(opt => {
            const optionLineData = allLines.find(line => String(line['台词序号']).trim() === opt.lineId);
            if (optionLineData) opt.text = `${optionLineData['台词内容']}（${opt.lineId}）`;
            processedOptionLines.add(opt.lineId);
        });
        story[trigger.lineId] = trigger;
        processedOptionLines.add(trigger.lineId);
    });

    for (const line of allLines) {
        const lineId = String(line['台词序号']).trim();
        if (!lineId || lineId === 'undefined' || processedOptionLines.has(lineId)) continue;
        
        const linsInfo = linsMap.get(lineId) || {};
        let finalEmotionImagePath = null;
        let finalEmotionSoundPath = null;

        const imageId = linsInfo['表情图片编号'];
        if (imageId && typeof imageId === 'string' && imageId.trim() !== '/') {
            const parts = imageId.split('_');
            if (parts.length >= 3) {
                const charId = parts[1];
                const emoId = parts[2];
                finalEmotionImagePath = `static/A05_Emoji_images/${charId}/${charId}_${emoId}.png`;
            }
        }

        const soundId = linsInfo['表情音效编号'];
        if (soundId && typeof soundId === 'string' && soundId.trim() !== '/') {
            const parts = soundId.split('_');
            if (parts.length >= 3) {
                const charId = parts[1];
                const soundCode = parts[2];
                finalEmotionSoundPath = `static/A07_Emoji_sounds/${charId}/${charId}_${soundCode}.mp3`;
            }
        }

        const cue = {
            lineId: lineId,
            EventType: '',
            characterId: String(line['角色编号']),
            text: `${line['台词内容']}（${lineId}）`,
            shotImage: `static/A04_Story_images/${lineId.substring(0, 9)}00.png`,
            shotSound: `static/A03_Sound/${lineId.substring(0, 9)}00.mp3`,
            emotionImage: finalEmotionImagePath,
            emotionSound: finalEmotionSoundPath,
            next: null
        };

        if (plotQuestionMap.has(lineId)) {
            cue.EventType = 'D1_6_PlotQuestion';
            const questionData = plotQuestionMap.get(lineId);
            cue.questionText = questionData['问题(下一章节梗概)'];
            cue.options = [
                { id: 'A', text: questionData['选项A(玩家态度)'] },
                { id: 'B', text: questionData['选项B(玩家态度)'] }
            ];
        } else {
            cue.EventType = 'D1_1_PlayDialogue';
        }
        story[lineId] = cue;
    }

    const allLineIdsInOrder = allLines.map(l => String(l['台词序号']).trim()).filter(Boolean);
    for (let i = 0; i < allLineIdsInOrder.length - 1; i++) {
        const currentId = allLineIdsInOrder[i];
        const nextId = allLineIdsInOrder[i + 1];
        if (story[currentId] && story[currentId].EventType === 'D1_1_PlayDialogue') {
            story[currentId].next = nextId;
        }
    }
    
    const outputPath = path.join(OUTPUT_PATH, 'story_data.json');
    fs.writeFileSync(outputPath, JSON.stringify({ chapters, story }, null, 2), 'utf-8');
    console.log(`✅ story_data.json 已成功生成。`);
}

// --- 4. 主执行函数 ---
function main() {
    try {
        console.log('--- 开始执行配置生成任务 ---');
        if (!fs.existsSync(OUTPUT_PATH)) {
            fs.mkdirSync(OUTPUT_PATH, { recursive: true });
        }
        generateCharacterConfig();
        generateStoryData();
        console.log('--- ✅ 所有任务已成功完成 ---');
    } catch (error) {
        console.error('\n--- ❌ 任务执行失败 ---');
        console.error(error.message);
        process.exit(1);
    }
}

main();