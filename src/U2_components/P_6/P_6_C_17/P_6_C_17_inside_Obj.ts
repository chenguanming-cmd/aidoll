export interface IProps {
  text: string;
  /** 是否禁用按钮 */
  disabled?: boolean;
  /** 是否显示已发送文案（优先于内部 state） */
  sent?: boolean;
}

export interface IEmits {
  (e: 'click', payload: { text: string }): void;
  (e: 'update-disabled', disabled: boolean): void;
  (e: 'update-sent', sent: boolean): void;
}
