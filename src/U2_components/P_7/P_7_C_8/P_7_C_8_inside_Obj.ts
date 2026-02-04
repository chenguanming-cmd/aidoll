export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  src: string;

  alt?: string;

  fit?: ImageFit;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}