export interface IRewardData {
  title: string;
  subtitle: string;
  level: string;
  description: string;
  imageUrl: string;
  animationUrl: string;
}

export interface IProps {
  // [FID_P99_C34_001]
  visible: boolean;
  // [FID_P99_C34_002]
  rewardData: IRewardData;
}

export interface IEmits {
  (e: 'close'): void;
  (e: 'update:visible', value: boolean): void;
}