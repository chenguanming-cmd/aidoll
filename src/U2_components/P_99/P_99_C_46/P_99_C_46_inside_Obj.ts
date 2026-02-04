import { Component } from 'vue';



export interface IProps {

  disabled?: boolean;

  type?: 'primary' | 'success' | 'warning' | 'danger';

  size?: 'large' | 'default' | 'small';

  loading?: boolean;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

}