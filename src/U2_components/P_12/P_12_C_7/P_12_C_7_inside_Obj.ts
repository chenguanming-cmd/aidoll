export interface IRewardAvatar {

    id: string;

    src: string;

    type: 'reward';

    isLocked: boolean;

    unlockCondition: string;

}



export interface IProps {

  title: string;

  items: IRewardAvatar[];

}