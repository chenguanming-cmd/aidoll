export interface IProps {
  // [FID_P15_C6_001]
  orderId: string;
}

export interface IEmits {
  (e: 'click', payload: { orderId: string }): void;
}