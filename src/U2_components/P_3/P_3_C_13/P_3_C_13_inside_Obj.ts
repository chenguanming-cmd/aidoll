export interface DialogueData {
  imageUrl: string;
  name: string;
  text: string;
}

export interface IProps {
  dialogue: DialogueData;
  visible: boolean;
}

export type IEmits = {};