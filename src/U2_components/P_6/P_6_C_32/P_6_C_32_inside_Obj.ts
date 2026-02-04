export interface IGift {

  id: string;

  name: string;

  price: number;

  affinityValue: number;

  iconUrl: string; // Note: Child components might need adaptation if they expect imageUrl

}



export interface IProps {

  visible: boolean;

  gifts: IGift[];

  receivedGiftCount: number;

}



export interface IGiftClickPayload {

  giftId: string;

}



export interface IEmits {

  (e: 'sendGift', payload: { giftId: string }): void;

  (e: 'close'): void;

}