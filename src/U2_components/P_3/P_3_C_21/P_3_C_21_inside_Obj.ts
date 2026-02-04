export interface IOption {
  id: string;
  text: string;
  type: 'dialogue' | 'nonsense';
}

export interface IProps {
  visible: boolean;
  playerName: string;
  options: IOption[];
}

export type IEmits = (e: 'choice', optionId: string | number) => void;