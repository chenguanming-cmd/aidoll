type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info';
type TextSize = 'large' | 'default' | 'small';

export interface IProps {
  title: string;
  tag?: string;
  type?: TextType;
  size?: TextSize;
  truncated?: boolean;
  lineClamp?: string | number;
}