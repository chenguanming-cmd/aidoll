export interface IProps {

  buttonText?: string;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

}