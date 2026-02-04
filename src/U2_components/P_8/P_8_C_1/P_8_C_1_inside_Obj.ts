import { CSSProperties } from 'vue';
import { CharacterData } from './P_8_C_1_U9_domain';

export type CardShadow = 'always' | 'hover' | 'never';

export interface IProps {
  /**
   * [FID_P8_C1_001] 角色完整数据对象
   */
  characterData?: CharacterData | null;

  /**
   * [FID_P8_C1_002] 加载状态
   */
  loading?: boolean;

  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: CardShadow;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}