// 文件路径: P_3_C_44_U3_api.ts
import optionsConfigRaw from '../../../U8_config/options_config.json';
import { IOptionConfigItem } from './P_3_C_44_inside_Obj';

const configData = optionsConfigRaw as Record<string, any>;

export const P_3_C_44_U3_api = {
  // 检查自动剧情中的 SR 窗口
  checkAutoSR(lineId: string): IOptionConfigItem | null {
    const node = configData[lineId];
    if (node && node.autoResult) {
        // 兼容 rewardType 或 feedbackType 标记
        if (node.autoResult.rewardType === "临时加成：SR窗口" || node.autoResult.feedbackType === "SR几率") {
            return node.autoResult;
        }
    }
    return null;
  },

  // 检查手动选项中的 SR 窗口
  checkOptionSR(eventId: string, optionId: string): IOptionConfigItem | null {
      const node = configData[eventId];
      if (node && node.options) {
          const opt = node.options.find((o: any) => o.optionId === optionId);
          if (opt && (opt.rewardType === "临时加成：SR窗口" || opt.feedbackType === "SR几率")) {
              return opt;
          }
      }
      return null;
  }
};