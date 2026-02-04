export interface IProps {

  src: string;

  placeholderImage?: string;

  autoplay?: boolean;

  muted?: boolean;

  loop?: boolean;

  controls?: boolean;

}



export interface IEmits {

  (e: 'load-error'): void;

}