export interface IProps {

  subtitle: string;

  tag?: string;

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

  lineClamp?: string | number;

}