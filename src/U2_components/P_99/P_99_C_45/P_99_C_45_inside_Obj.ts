import { Component } from 'vue';



export interface IProps {

  text?: string;

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

  icon?: string | Component;

  color?: string;

  tag?: string | Component;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

}