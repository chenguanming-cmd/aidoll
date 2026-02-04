type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  src: string;

  fit?: Fit;

  lazy?: boolean;

}