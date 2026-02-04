export interface IProps {

  text: string;

  disabled?: boolean;

}



export interface IEmits {

  (e: 'click', payload: { text: string }): void;

}