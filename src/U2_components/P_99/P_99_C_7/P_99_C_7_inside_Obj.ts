export interface IProps {
  isSelected: boolean; // Add prop
  disabled?: boolean;
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  loading?: boolean;
}

export interface IEmits {
  (e: 'click', event: MouseEvent): void;
  (e: 'select'): void; // Add event
}