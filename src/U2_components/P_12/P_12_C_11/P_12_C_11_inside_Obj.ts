export interface IPriceData {

  currency: string;

  amount: number;

}



export interface IAvatarItem {

  id: string;

  src: string;

  type: 'store';

  isPurchased: boolean;

  priceData?: IPriceData;

}



export interface IProps {

  itemData: IAvatarItem;

}