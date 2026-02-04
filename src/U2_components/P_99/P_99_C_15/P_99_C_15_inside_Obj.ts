export interface IProps {

  description: string;

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}