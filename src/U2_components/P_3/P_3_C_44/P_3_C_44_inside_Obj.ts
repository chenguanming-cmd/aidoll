// P_3_C_44_inside_Obj.ts

// 定义 options_config.json 中单条数据的结构
export interface IOptionConfigItem {
  OptionID: string;       // 选项ID，用于匹配
  rewardAmount?: string | number; // 奖励金额
  feedbackValue?: number; // SR数值 (小数)
  [key: string]: any;     // 允许其他字段
}

export interface IProps {
  // 此组件无父组件传参，故为空，但保留定义
}