export interface IProps {
  branchId: string | number;
  text: string;
  jumpsTo: string;
  choiceCode: string;
  requiredAttr?: number;
  disabled?: boolean;
  loading?: boolean;
}

export type IEmits = (e: 'select', payload: { branchId: string | number }) => void;