export interface IProps {

  src?: string;

  size?: number | string;

  color?: string;

}



export type IEmits = {

  (e: 'onClick'): void;

};