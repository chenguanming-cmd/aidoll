export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

export interface IProps {
  imageUrl: string;
  fit?: ImageFit;
  lazy?: boolean;
  previewSrcList?: string[];
  initialIndex?: number;
}

export interface IEmits {
  (e: 'load', event: Event): void;
  (e: 'error', event: Event): void;
  (e: 'switch', index: number): void; // For image previews
  (e: 'close'): void; // For image previews
}