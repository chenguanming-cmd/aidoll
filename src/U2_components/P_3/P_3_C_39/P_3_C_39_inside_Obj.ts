export interface IProps {
  text: string;
}

export interface ITextProps {
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}