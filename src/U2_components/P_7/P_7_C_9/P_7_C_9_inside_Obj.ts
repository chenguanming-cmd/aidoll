export type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

export type TextSize = 'large' | 'default' | 'small';



export interface IProps {

  title: string;

  type?: TextType;

  size?: TextSize;

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}