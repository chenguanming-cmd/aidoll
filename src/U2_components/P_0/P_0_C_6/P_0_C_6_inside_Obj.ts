export interface IProps {

  modelValue: string;

  placeholder?: string;

  isError?: boolean;

  disabled?: boolean;

  type?: string;

}



export interface IEmits {

  (e: 'update:modelValue', value: string): void;

}