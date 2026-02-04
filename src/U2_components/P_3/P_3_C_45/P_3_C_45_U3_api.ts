// 文件路径: P_3_C_45_U3_api.ts
import rawOptionsConfig from '../../../U8_config/options_config.json';
import { IOptionConfigItem } from './P_3_C_45_inside_Obj';

const configData = rawOptionsConfig as Record<string, any>;

export const P_3_C_45_U3_api = {
  getConfig() { return rawOptionsConfig; },

  // 获取自动结果配置
  getConfigByEventId(eventId: string): { autoResult?: IOptionConfigItem } | null {
    return configData[eventId] || null;
  },

  // 获取手动选项配置 (修复的核心)
  getFeedbackByOption(eventId: string, optionId: string): IOptionConfigItem | null {
      const eventNode = configData[eventId];
      if (eventNode && eventNode.options) {
          const option = eventNode.options.find((opt: any) => opt.optionId === optionId);
          return option || null;
      }
      return null;
  }
};