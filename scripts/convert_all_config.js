/**
 * =============================================================================
 * 剧情/选项/章节 配置生成脚本 (文件名修正版)
 * =============================================================================
 *
 * 功能:
 * 1. 读取 static/A6 下的 6 个 CSV 文件 (支持长文件名)。
 * 2. 生成 options_config.json (整合分镜问题 + 选项内容)。
 * 3. 生成 chapter_config.json (整合章节 + 剧情包 + 价格)。
 * 4. 生成 reward_types.json (奖励类型定义)。
 *
 * 运行:
 * node scripts/convert_all_config.js
 *
 * =============================================================================
 */

const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');

// --- 1. 路径与文件名定义 ---

// 数据源目录: static/A6
const DATA_PATH = path.join(__dirname, '..', 'static', 'A6');
// 输出目录: U8_config
const OUTPUT_PATH = path.join(__dirname, '..', 'U8_config');

// ★★★ 关键修改：使用您实际的文件名 (包含 .xlsx - Sheet1.csv 后缀) ★★★
const FILES = {
    // 选项内容表
    OPTIONS: 'A06_07_1.xlsx',      
    // 奖励类型表
    REWARDS: 'A06_07_2.xlsx',      
    // 分镜问题表
    QUESTIONS: 'A06_07_3分镜问题.xlsx', 
    // 章节列表
    CHAPTERS: 'A06_08_1.xlsx',     
    // 剧情包映射
    PACK_MAP: 'A06_08_2.xlsx',     
    // 剧情包价格
    PACK_PRICE: 'A06_08_3.xlsx'    
};

// --- 2. 辅助函数 ---

function readCsv(fileName) {
    const filePath = path.join(DATA_PATH, fileName);
    try {
        if (!fs.existsSync(filePath)) {
            // 如果找不到文件，尝试打印当前目录下的文件列表，方便排查
            console.error(`\n❌ 错误: 找不到文件 -> ${fileName}`);
            console.error(`   脚本尝试读取的完整路径: ${filePath}`);
            console.error(`   请检查文件名是否完全匹配 (注意 .csv 或 .xlsx 后缀)。`);
            throw new Error(`File missing: ${fileName}`);
        }
        
        // 即使是 CSV，xlsx 库也能读取
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        
        // defval: '' 保证空单元格不会导致数据错位
        return xlsx.utils.sheet_to_json(sheet, { defval: '' });
    } catch (error) {
        if (error.message.startsWith('File missing')) throw error;
        console.error(`❌ 读取文件失败: ${fileName}`, error.message);
        throw error;
    }
}

// --- 3. 生成逻辑函数 ---

/**
 * 生成 reward_types.json
 * 注意：奖励表通常第二行才是真正的表头，如果生成为空，可能需要加 header:2 参数
 */
function generateRewardTypes() {
    console.log(`Processing rewards from: ${FILES.REWARDS}`);
    
    // 针对奖励表，尝试使用第 2 行作为表头（如果第一行是中文大标题）
    // 先按默认读取，检查字段是否存在
    let data = readCsv(FILES.REWARDS);
    
    // 检查第一行是否有 '类型编号' 字段
    if (data.length > 0 && !data[0]['类型编号']) {
        console.log('   检测到第一行可能不是表头，尝试跳过第一行读取...');
        const filePath = path.join(DATA_PATH, FILES.REWARDS);
        const workbook = xlsx.readFile(filePath);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        // header: 1 表示按数组读取，手动处理
        // 这里直接用 xlsx 的 range 选项可能更简单，但为了通用性，我们重新读取
        data = xlsx.utils.sheet_to_json(sheet, { range: 1, defval: '' }); // range: 1 表示跳过第0行(即第一行)
    }

    const config = {};
    let count = 0;

    data.forEach(row => {
        const id = row['类型编号'];
        if (!id) return;
        config[id] = {
            type: row['奖励类型'],
            level: row['等级（低到高）'],
            value: row['达成值'],
            material: row['达成素材奖励']
        };
        count++;
    });

    fs.writeFileSync(path.join(OUTPUT_PATH, 'reward_types.json'), JSON.stringify(config, null, 2));
    console.log(`✅ reward_types.json 生成完毕 (包含 ${count} 条数据)`);
}

function generateOptionsConfig() {
    console.log(`Processing options...`);
    const questionsData = readCsv(FILES.QUESTIONS);
    const optionsData = readCsv(FILES.OPTIONS);
    const config = {};

    // 1. 加载分镜问题
    questionsData.forEach(row => {
        const eventId = row['分镜序号'];
        if (eventId) {
            config[eventId] = {
                eventId: eventId,
                question: row['分镜问题'], 
                options: []
            };
        }
    });

    // 2. 填入选项
    let optionCount = 0;
    optionsData.forEach(row => {
        const rewardId = row['获得奖励编号'];
        if (!rewardId) return;

        // 解析 EventID (假设格式 RW-A0400000100-01)
        const parts = rewardId.split('-');
        let eventId = null;
        if (parts.length >= 2) {
            eventId = parts[1];
        }

        if (!eventId) return;

        // 兜底创建
        if (!config[eventId]) {
            config[eventId] = {
                eventId: eventId,
                question: "", 
                options: []
            };
        }

        const optionId = String(row['玩法/选项序号']);
        const optionObj = {
            optionId: optionId,
            text: row['玩法/选项内容（P_3_C_38）'],
            rewardId: rewardId,
            toast: row['Toast（P_3_C_42）'],
            rewardType: row['奖励类型（标记无需展示）'],
            rewardAmount: row['奖励数量'],
            feedbackType: row['剧本反馈数值类型（P_3_C_44、P_3_C_45）'],
            feedbackValue: row['数值增减']
        };

        if (optionId === '0') {
            config[eventId].autoResult = optionObj;
        } else {
            config[eventId].options.push(optionObj);
        }
        optionCount++;
    });

    fs.writeFileSync(path.join(OUTPUT_PATH, 'options_config.json'), JSON.stringify(config, null, 2));
    console.log(`✅ options_config.json 生成完毕 (包含 ${optionCount} 个选项)`);
}

function generateChapterConfig() {
    console.log(`Processing chapters...`);
    const chaptersData = readCsv(FILES.CHAPTERS);
    const packMapData = readCsv(FILES.PACK_MAP);
    const packPriceData = readCsv(FILES.PACK_PRICE);

    // 映射: 章节 -> 剧情包
    const chapterToPack = {};
    packMapData.forEach(row => {
        if (row['章节编号']) chapterToPack[row['章节编号']] = row['剧情包编号'];
    });

    // 映射: 剧情包 -> 价格
    const packInfo = {};
    packPriceData.forEach(row => {
        const pid = row['剧情包编号'];
        if (pid) {
            packInfo[pid] = {
                price: row['解锁价格'],
                // 处理长列名
                note: row['（暂定一角色主线20钻/包，角色分支30钻/包，开幕和尾包无需付费）'] || row['备注'] || '' 
            };
        }
    });

    const result = { packs: packInfo, chapters: {} };
    let chapCount = 0;

    chaptersData.forEach(row => {
        const cid = row['章节编号'];
        if (!cid) return;
        
        result.chapters[cid] = {
            id: cid,
            title: row['章节名称'],
            unlockCondition: row['解锁条件'],
            packId: chapterToPack[cid] || null,
            subChapterId: row['子章节编号'],
            subChapterTitle: row['子章节名称']
        };
        chapCount++;
    });

    fs.writeFileSync(path.join(OUTPUT_PATH, 'chapter_config.json'), JSON.stringify(result, null, 2));
    console.log(`✅ chapter_config.json 生成完毕 (包含 ${chapCount} 个章节)`);
}

// --- 4. 主流程 ---

function main() {
    try {
        console.log('--- 开始执行配置生成 (v3: 文件名修正版) ---');
        
        // 1. 检查源数据目录
        if (!fs.existsSync(DATA_PATH)) {
            throw new Error(`目录不存在: ${DATA_PATH}\n请检查文件夹名称是否正确 (例如 Aidoll20250912/static/A6)`);
        }

        // 2. 打印当前目录下的文件，帮助排查
        console.log(`\n📂 正在扫描目录: ${DATA_PATH}`);
        const files = fs.readdirSync(DATA_PATH);
        console.log(`   发现 ${files.length} 个文件:`);
        files.forEach(f => console.log(`   - ${f}`));
        console.log('-------------------------------------------\n');

        // 3. 创建输出目录
        if (!fs.existsSync(OUTPUT_PATH)) {
            fs.mkdirSync(OUTPUT_PATH, { recursive: true });
        }

        // 4. 执行生成
        generateRewardTypes();
        generateOptionsConfig();
        generateChapterConfig();

        console.log('\n--- ✅ 所有任务执行成功 ---');
    } catch (err) {
        console.error('\n--- ❌ 脚本执行出错 ---');
        console.error(err.message);
        // 如果需要看完整堆栈，可以取消下面注释
        // console.error(err);
    }
}

main();