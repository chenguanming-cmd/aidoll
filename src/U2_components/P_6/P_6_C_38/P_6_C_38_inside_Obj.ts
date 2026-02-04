export interface IGift {

  id: string;

  name: string;

  price: number | string;

  imageUrl: string;

}



export interface IProps {

  gifts: IGift[];

  selectedGiftId?: string;

}



export interface IGiftClickPayload {

  giftId: string;

}



export interface IEmits {

  (e: 'selectGift', payload: IGiftClickPayload): void;

}