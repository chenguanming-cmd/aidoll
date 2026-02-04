import { AvatarDataResponse, AvatarItemDTO } from '@/U3_api/P_12/A_UserProfile';

export { AvatarItemDTO }; // Re-export for sub-components

export interface IProps {
  /**
   * [FID_P12_C5_001] 完整头像分组数据
   */
  avatarData: AvatarDataResponse;
}

export type IEmits = {
  (e: 'select-avatar', avatar: AvatarItemDTO): void;
  (e: 'purchase-avatar', avatar: AvatarItemDTO): void;
  (e: 'show-info', info: { unlockCondition: string }): void;
};