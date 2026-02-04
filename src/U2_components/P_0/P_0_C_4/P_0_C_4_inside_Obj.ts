export interface IProps {

  disabled?: boolean;

  loading?: boolean;

  countdown?: number;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

  (e: 'countdown-end'): void;

}