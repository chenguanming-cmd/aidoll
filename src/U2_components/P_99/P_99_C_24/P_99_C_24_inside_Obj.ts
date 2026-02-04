export interface IProps {

  visible: boolean;

}



export interface IEmits {

  (e: 'confirm'): void;

  (e: 'cancel'): void;

}