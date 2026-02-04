type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

type TextSize = 'large' | 'default' | 'small';



export interface IProps {

  isSelected: boolean;

  price: string;

  type?: TextType;

  size?: TextSize;

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}