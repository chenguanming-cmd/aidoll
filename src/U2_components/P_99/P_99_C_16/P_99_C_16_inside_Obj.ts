export interface IProps {
  visible: boolean;
  title: string;
  imageUrl?: string;
  buttonText: string;
}

export interface IEmits {
  (e: 'close'): void;
  (e: 'action', payload: { type: string }): void;
  (e: 'update:visible', value: boolean): void;
}