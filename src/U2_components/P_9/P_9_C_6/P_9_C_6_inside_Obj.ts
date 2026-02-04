export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  imageUrl: string;

  fit?: ImageFit;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}