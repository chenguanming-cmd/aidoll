import { reactive } from 'vue';
import { FeedbackItem } from './P_3_C_45_inside_Obj';

interface State {
  totalScore: number;
  feedbackQueue: FeedbackItem[];
  currentFeedback: FeedbackItem | null;
  isProcessing: boolean;
}

export const state = reactive<State>({
  totalScore: 0,           // 紫色文本显示的累计分数
  feedbackQueue: [],       // 等待显示的反馈队列
  currentFeedback: null,   // 当前正在显示的反馈项（控制粉色文本）
  isProcessing: false,     // 队列锁
});

export const P_3_C_45_inside_State = state;