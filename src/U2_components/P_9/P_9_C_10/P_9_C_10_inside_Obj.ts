type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  src: string;

  fit?: Fit;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}