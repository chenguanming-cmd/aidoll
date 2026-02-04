export interface IProps {
  modelValue?: string;
  placeholder?: string;
  disabled?: boolean;
  /** 挂载后自动聚焦 */
  autoFocus?: boolean;
}
export interface IEmits {
  (e: 'update:modelValue', value: string): void;
  (e: 'enter'): void; // 回车发送
}
