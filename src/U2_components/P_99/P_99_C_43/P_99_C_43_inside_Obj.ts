type FitProperty = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  imageUrl?: string;

  fit?: FitProperty;

}



export interface IEmits {

  (e: 'load', event: Event): void;

  (e: 'error', event: Event): void;

}