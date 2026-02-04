export interface IProps {

  phoneNumber: string;

  isError?: boolean;

  errorMessage?: string;

  disabled?: boolean;

  sendingCode?: boolean;

}



export interface IEmits {

  (e: 'update:phoneNumber', value: string): void;

  (e: 'send-code', payload: { phoneNumber: string }): void;

}