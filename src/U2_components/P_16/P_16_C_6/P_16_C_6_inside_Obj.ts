type TextType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

type TextSize = 'large' | 'default' | 'small';



export interface IProps {

  isSelected: boolean;

  amount: number;

  type?: TextType;

  size?: TextSize;

  truncated?: boolean;

  lineClamp?: string | number;

  tag?: string;

}