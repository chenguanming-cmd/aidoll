export interface IAvatarItem {

  id: string;

  src: string;

  type: 'reward';

  isLocked: boolean;

  unlockCondition: string;

}



export interface IProps {

  itemData: IAvatarItem;

}