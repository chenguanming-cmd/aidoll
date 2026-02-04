export interface IProps {
  code: string;
  codeInputDisabled?: boolean; // 验证码输入框是否禁用
  loginDisabled?: boolean;
  loginLoading?: boolean;
  isError?: boolean;      // Add this line
  errorMessage?: string;  // Add this line
}

export interface IEmits {
  (e: 'update:code', value: string): void;
  (e: 'submit', payload: { code: string }): void;
}