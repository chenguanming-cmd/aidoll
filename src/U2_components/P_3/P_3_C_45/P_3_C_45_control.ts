// 文件路径: P_3_C_45_control.ts
import { watch } from 'vue';
import { IProps } from './P_3_C_45_inside_Obj';
import { state } from './P_3_C_45_inside_State';
import { P_3_C_45_U3_api } from './P_3_C_45_U3_api';
import { useS3_1Store } from '@/U4_stores/S_104';

export function useControl(props: IProps) {
  const storyController = useS3_1Store();

  const processQueue = async () => {
    if (state.isProcessing || state.feedbackQueue.length === 0) return;
    state.isProcessing = true;
    const item = state.feedbackQueue.shift();
    if (item) {
      state.currentFeedback = item;
      await new Promise(resolve => setTimeout(resolve, 2000));
      state.currentFeedback = null;
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    state.isProcessing = false;
    if (state.feedbackQueue.length > 0) processQueue();
  };

  const addFeedback = (type: string, value: number) => {
    if (!type || value === 0 || type === "——") return;
    
    const scoreTypes = ['好感', '信任', '依赖', '好感度'];
    if (scoreTypes.some(t => type.includes(t))) {
       state.totalScore = parseFloat((state.totalScore + value).toFixed(2));
    }
    state.feedbackQueue.push({ type, value });
    processQueue();
  };

  // 1. 监听自动剧情 (AutoResult)
  watch(() => storyController.currentLineId, (newLineId) => {
    if (!newLineId) return;
    const config = P_3_C_45_U3_api.getConfigByEventId(newLineId);
    if (config && config.autoResult) {
        const { feedbackType, feedbackValue } = config.autoResult;
        if (feedbackType && feedbackValue) addFeedback(feedbackType, feedbackValue);
    }
  });

  // 2. 监听用户选择 (手动触发数值变化)
  watch(() => storyController.lastSelectedOption, (selection) => {
      if (!selection || !selection.eventId || !selection.optionId) return;
      
      console.log(`[P_3_C_45] 收到选择事件: ${selection.eventId}, ${selection.optionId}`);

      // 在 options_config.json 中查找此选项的 feedback
      const optionConfig = P_3_C_45_U3_api.getFeedbackByOption(selection.eventId, selection.optionId);
      
      if (optionConfig && optionConfig.feedbackType && optionConfig.feedbackValue !== undefined) {
          console.log(`[P_3_C_45] 触发数值反馈: ${optionConfig.feedbackType} ${optionConfig.feedbackValue}`);
          addFeedback(optionConfig.feedbackType, optionConfig.feedbackValue);
      }
  
  }, { deep: true });

  return { addFeedback };
}