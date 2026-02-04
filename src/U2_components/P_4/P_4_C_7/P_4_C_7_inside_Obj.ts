import { Ref } from 'vue';

type FitValue = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

export interface IProps {
  src: string;
  alt?: string;
  visible?: boolean;
  fit?: FitValue;
  lazy?: boolean;
  scrollContainer?: string | HTMLElement;
  previewSrcList?: string[];
  initialIndex?: number;
}

export interface IState {
  isLoading: Ref<boolean>;
  hasError: Ref<boolean>;
  showPreview: Ref<boolean>;
}

export type Emits = {
  (e: 'load', event: Event): void;
  (e: 'error', event: Event): void;
  (e: 'switch', index: number): void;
  (e: 'close'): void;
};