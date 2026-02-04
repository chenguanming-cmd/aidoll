export interface IGift {
  id: string;
  name: string;
  price: number | string;
  imageUrl: string;
}

export interface IProps {
  giftData: IGift;
  isSelected: boolean;
  disabled?: boolean; // ✅ Added disabled prop
}

export interface IEmits {
  (e: 'click', payload: { giftId: string }): void;
}