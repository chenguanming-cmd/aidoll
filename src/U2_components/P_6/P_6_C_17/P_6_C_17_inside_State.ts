import { reactive } from 'vue';
import { IProps } from './P_6_C_17_inside_Obj';

export interface IState {
  buttonText: string;
}

export function useState(props: IProps): IState {
  const state = reactive<IState>({
    buttonText: props.text !== '.nan' ? props.text : 'Option 2',
  });
  return state;
}