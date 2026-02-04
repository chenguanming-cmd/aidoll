import { Mode } from './P_3_C_17_inside_Obj';
import {
  iconPathP3E14,
  iconPathP3E15,
  iconPathP3E16,
} from './P_3_C_17_U6_assets';

/**
 * 将播放模式映射到对应的图标路径
 */
export const autoplayIcons: Record<Mode, string> = {
  off: iconPathP3E14,
  x1: iconPathP3E15,
  x2: iconPathP3E16,
};