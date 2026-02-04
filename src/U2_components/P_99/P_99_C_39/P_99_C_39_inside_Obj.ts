export interface IProps {

  text?: string;

  tag?: string;

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

}