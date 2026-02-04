export interface IProps {
  disabled?: boolean;
  /** 仅用于日志观察：父组件把输入框当前值透传给按钮打印 */
  currentText?: string;
}
export interface IEmits { (e: 'click'): void; }
