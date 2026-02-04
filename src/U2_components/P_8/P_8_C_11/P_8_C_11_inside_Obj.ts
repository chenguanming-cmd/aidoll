import { CharacterDTO } from '@/U3_api/P_8/A_CharacterList';

export interface IProps {
  /**
   * [FID_P8_C11_001] 角色列表 (已解锁)
   */
  characters: CharacterDTO[];

  /**
   * [FID_P8_C11_002] 选中角色ID
   */
  selectedCharacterId?: string | number;

  height?: string | number;
  maxHeight?: string | number;
  native?: boolean;
  always?: boolean;
  noresize?: boolean;
  tag?: string;
}

export type ScrollPayload = {
  scrollTop: number;
  scrollLeft: number;
};