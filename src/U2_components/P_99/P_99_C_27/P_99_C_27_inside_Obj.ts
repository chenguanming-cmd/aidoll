export interface IProps {

  modelValue: string;

}



export interface IEmits {

  (e: 'update:modelValue', value: string): void;

  (e: 'search', searchTerm: string): void;

}