import { Component } from 'vue';



export interface IProps {

  disabled?: boolean;

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  icon?: string | Component;

  color?: string;

  tag?: string | Component;

}