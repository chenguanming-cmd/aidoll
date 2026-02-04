import { HTMLElement } from 'vue';
type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

export interface IProps {
  /**
   * [FID_P5_C7_001] 图片路径
   */
  src: string;
  
  alt?: string;
  fit?: Fit;
  lazy?: boolean;
  scrollContainer?: string | HTMLElement;
  previewSrcList?: string[];
  initialIndex?: number;
}