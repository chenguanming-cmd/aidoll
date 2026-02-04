import { Component } from 'vue';



export interface IProps {

  // Main prop from control section

  shareUrl: string;



  // Props from library component CL_9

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