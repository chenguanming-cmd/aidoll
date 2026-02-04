export interface IProps {
  modelValue?: boolean; // ✨ MODIFIED: Changed from required to optional by adding '?'
  title?: string;
}

export interface IEmits {
  (e: 'update:modelValue', value: boolean): void;
}