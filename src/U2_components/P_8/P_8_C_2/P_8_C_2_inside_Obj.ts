type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  imageUrl: string;

  fit?: Fit;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}