import { Component } from 'vue';



export interface IProps {

  text?: string;

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  underline?: 'always' | 'hover' | 'never';

  disabled?: boolean;

  href?: string;

  icon?: string | Component;

}



export interface IEmits {

  (e: 'click', event: MouseEvent): void;

}