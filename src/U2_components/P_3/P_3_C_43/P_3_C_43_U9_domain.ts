// 文件路径: U2_components/P_3/P_3_C_43/P_3_C_43_U9_domain.ts
import rawOptionsConfig from '../../../U8_config/options_config.json';

interface OptionItemConfig {
    optionId: string;
    text: string;
    rewardId: string;
    toast: string; 
    rewardType: string;
    rewardAmount: number;
    feedbackType: string;
    feedbackValue: number;
}

interface EventNodeConfig {
    eventId: string;
    question: string;
    options: OptionItemConfig[];
    autoResult?: OptionItemConfig;
}

type OptionsConfigFile = Record<string, EventNodeConfig>;

// 缓存配置
const ToastLookupMap = new Map<string, string>();
const EventConfigMap = new Map<string, EventNodeConfig>();

function initConfig() {
    try {
        const config = rawOptionsConfig as unknown as OptionsConfigFile;
        Object.entries(config).forEach(([key, node]) => {
            EventConfigMap.set(key, node);
            
            // 索引 Options 中的奖励
            if (node.options && Array.isArray(node.options)) {
                node.options.forEach((opt) => {
                    if (opt.rewardId && opt.toast) {
                        ToastLookupMap.set(opt.rewardId, opt.toast);
                    }
                });
            }
            // 索引 AutoResult
            if (node.autoResult && node.autoResult.rewardId && node.autoResult.toast) {
                ToastLookupMap.set(node.autoResult.rewardId, node.autoResult.toast);
            }
        });
        console.log(`[P_3_C_43_U9_domain] 配置加载完成。Events: ${EventConfigMap.size}`);
    } catch (error) {
        console.error("[P_3_C_43_U9_domain] 解析 options_config.json 失败:", error);
    }
}

initConfig();

// --- 对外暴露的方法 ---

export function getToastTextFromConfig(id: string): string {
    if (!id) return "";
    return ToastLookupMap.get(id) || `获得物品(${id})`;
}

// 获取自动奖励
export function getAutoRewardsByLineId(lineId: string): OptionItemConfig[] {
    const eventNode = EventConfigMap.get(lineId);
    if (eventNode && eventNode.autoResult && eventNode.autoResult.rewardId) {
        return [eventNode.autoResult];
    }
    return [];
}

// 获取手动选择奖励 (修复的核心)
export function getOptionReward(eventId: string, optionId: string): OptionItemConfig | null {
    const eventNode = EventConfigMap.get(eventId);
    if (!eventNode || !eventNode.options) return null;
    
    const option = eventNode.options.find(opt => opt.optionId === optionId);
    if (option && option.rewardId) {
        return option;
    }
    return null;
}