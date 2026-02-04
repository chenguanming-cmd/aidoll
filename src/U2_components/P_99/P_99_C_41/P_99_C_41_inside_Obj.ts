type FitProperty = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  src: string;

  fit?: FitProperty;

  lazy?: boolean;

  scrollContainer?: string | HTMLElement;

  previewSrcList?: string[];

  initialIndex?: number;

}



export interface IEmits {

  (e: 'load', event: Event): void;

  (e: 'error', event: Event): void;

  (e: 'switch', index: number): void;

  (e: 'close'): void;

}