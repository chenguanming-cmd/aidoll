export interface IProps {
  // 预留：如果有初始分数可从外部传入
  initialScore?: number;
}

export interface FeedbackItem {
  type: string;
  value: number;
}

// 对应 options_config.json 中的数据结构
// 根据提供的 json 示例调整接口
export interface IOptionConfigItem {
  optionId?: string;    // 选项ID
  rewardId?: string;    // 奖励ID
  feedbackType?: string; // 剧本反馈数值类型
  feedbackValue?: number; // 数值增减
  [key: string]: any;
}