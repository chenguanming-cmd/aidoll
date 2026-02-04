export interface IProps {

  title: string;

  size?: number | string;

  color?: string;

}



export type IEmits = {

  (e: 'onClick'): void;

};