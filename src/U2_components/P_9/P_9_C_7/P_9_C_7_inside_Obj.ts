export interface IProps {

  name: string;

  type?: 'primary' | 'success' | 'warning' | 'danger';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}