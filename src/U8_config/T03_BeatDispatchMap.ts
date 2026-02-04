import type { BeatDispatchRoute } from '@/U9_domain/DC/BranchDispatchDEP';

/**
 * T03: Beat Dispatch Map (节拍分发映射表)
 * 工单：定义 beat_id + choice_code → target_script_id 的路由规则
 */
export type BeatDispatchMap = Record<string, BeatDispatchRoute>;

const beatDispatchMap: BeatDispatchMap = {
    // ============ 第一章循环 (A04-A08) ============
    // 兼容旧代码 (如果还有地方用 TASK/LORE/LOVE)
    'A08_TASK': {
        target_script_id: 'S05',      // FightR06 (讨伐马库斯)
        pack_id: 'NC_02_01',
        description: '讨伐Boss-任务支线'
    },
    'A08_LORE': {
        target_script_id: 'S15',      // 内幕R02-R06
        pack_id: 'NC_02_LORE',
        description: '了解内幕-内幕支线'
    },
    'A08_LOVE': {
        target_script_id: 'S01_R02',  // LoveR02 (攻略莉莉丝)
        pack_id: 'NC_02_LOVE',
        description: '攻略恋爱'
    },

    // ============ A08 具体选项映射 (适配 P_3_C_30 真实ID) ============
    'A0800000608': { // 选项1: 仅利用亡灵 (对应 Task)
        target_script_id: 'A0801010101',
        pack_id: 'NC_02_01',
        description: '讨伐Boss-任务支线'
    },
    'A0800000609': { // 选项2: 剥夺所有 (对应 Lore)
        target_script_id: 'A0802010101',
        pack_id: 'NC_02_02',
        description: '了解内幕-内幕支线'
    },
    'A0800000610': { // 选项3: 真爱征服 (对应 Love)
        target_script_id: 'A0803010101',
        pack_id: 'NC_02_03',
        description: '攻略恋爱'
    },
    'A0800000611': { // 选项4: 纳入麾下 (对应 Other)
        target_script_id: 'A0900000101',
        pack_id: 'NC_03',
        description: '纳入麾下-特殊支线'
    },

    // ============ 第二章循环 (A10-A14) ============
    'A14_TASK': {
        target_script_id: 'S06',      // FightR09 (讨伐薇薇安)
        pack_id: 'NC_03_01',
        description: '讨伐Boss-任务支线'
    },
    'A14_LORE': {
        target_script_id: 'S21',      // 内幕R03-R07
        pack_id: 'NC_03_LORE',
        description: '了解内幕-内幕支线'
    },
    'A14_LOVE': {
        target_script_id: 'S02_R03',  // LoveR03 (攻略克莱尔)
        pack_id: 'NC_03_LOVE',
        description: '攻略恋爱'
    },

    'A1400000608': {
        target_script_id: 'A1401010101',
        pack_id: 'NC_03_01',
        description: '讨伐Boss-任务支线'
    },
    'A1400000609': {
        target_script_id: 'A1402010101',
        pack_id: 'NC_03_02',
        description: '了解内幕-内幕支线'
    },
    'A1400000610': {
        target_script_id: 'A1403010101',
        pack_id: 'NC_03_03',
        description: '攻略恋爱'
    },
    'A1400000611': {
        target_script_id: 'A1500000101',
        pack_id: 'NC_04',
        description: '培养为忠诚部下-主线推进'
    },

    // ============ 第三章循环 (A16-A20) ============
    'A20_TASK': {
        target_script_id: 'S07',      // FightR07 (讨伐瓦伦丁)
        pack_id: 'NC_04_01',
        description: '讨伐Boss-任务支线'
    },
    'A20_LORE': {
        target_script_id: 'S26',      // 内幕R04-R08
        pack_id: 'NC_04_LORE',
        description: '了解内幕-内幕支线'
    },
    'A20_LOVE': {
        target_script_id: 'S03_R04',  // LoveR04 (攻略塞勒涅)
        pack_id: 'NC_04_LOVE',
        description: '攻略恋爱'
    },

    'A2000000608': {
        target_script_id: 'A2001010101',
        pack_id: 'NC_04_01',
        description: '讨伐Boss-任务支线'
    },
    'A2000000609': {
        target_script_id: 'A2002010101',
        pack_id: 'NC_04_02',
        description: '了解内幕-内幕支线'
    },
    'A2000000610': {
        target_script_id: 'A2003010101',
        pack_id: 'NC_04_03',
        description: '攻略恋爱'
    },
    'A2000000611': {
        target_script_id: 'A2100000101',
        pack_id: 'NC_05',
        description: '赋予自由-主线推进'
    },

    // ============ 第四章循环 (A22-A26) ============
    'A26_TASK': {
        target_script_id: 'S08',      // FightR08 (讨伐夜博士)
        pack_id: 'NC_05_01',
        description: '讨伐Boss-任务支线'
    },
    'A26_LORE': {
        target_script_id: 'S28',      // 内幕R05-R09
        pack_id: 'NC_05_LORE',
        description: '了解内幕-内幕支线'
    },
    'A26_LOVE': {
        target_script_id: 'S04_R05',  // LoveR05 (攻略艾拉)
        pack_id: 'NC_05_LOVE',
        description: '攻略恋爱'
    },

    'A2600000608': {
        target_script_id: 'A2601010101',
        pack_id: 'NC_05_01',
        description: '讨伐Boss-任务支线'
    },
    'A2600000609': {
        target_script_id: 'A2602010101',
        pack_id: 'NC_05_02',
        description: '了解内幕-内幕支线'
    },
    'A2600000610': {
        target_script_id: 'A2603010101',
        pack_id: 'NC_05_03',
        description: '攻略恋爱'
    },
    'A2600000611': {
        target_script_id: 'A2700000101',
        pack_id: 'NC_06',
        description: '真正认可-主线推进'
    },
};

export default beatDispatchMap;
