export interface IProps {

  src: string;

  alt?: string;

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}



export type IEmits = {

  (e: 'onClick'): void;

};