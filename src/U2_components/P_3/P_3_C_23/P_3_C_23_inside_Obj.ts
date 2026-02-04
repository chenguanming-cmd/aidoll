export interface IProps {
  text: string;
  optionId: string | number;
}

export type IEmits = (e: 'select', optionId: string | number) => void;