export interface IProps {

  disabled?: boolean;

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | '';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  icon?: string | object;

  color?: string;

  tag?: string;

}