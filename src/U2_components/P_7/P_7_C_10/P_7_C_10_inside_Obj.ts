export interface IProps {

  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger';

  closable?: boolean;

  effect?: 'dark' | 'light' | 'plain';

  round?: boolean;

  color?: string;

  size?: 'large' | 'default' | 'small';

  checked?: boolean;

}



export type IEmits = {

  (e: 'close', evt: MouseEvent): void;

  (e: 'click', evt: MouseEvent): void;

  (e: 'update:checked', value: boolean): void;

};