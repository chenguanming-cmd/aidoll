export interface IProps {

  disabled?: boolean;

  loading?: boolean;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

}