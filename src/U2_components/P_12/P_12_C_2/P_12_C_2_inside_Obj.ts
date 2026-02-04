export interface IProps {

  value: string;

  isEditing: boolean;

  // 中文注解：输入框是否处于“错误状态”（用于失败时标红）
  hasError?: boolean;

}
