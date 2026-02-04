import { Component } from 'vue';



export interface IProps {

  active?: boolean;

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

  color?: string;

  tag?: string | Component;

}



export type IEmits = {

  (e: 'click', evt: MouseEvent): void;

};