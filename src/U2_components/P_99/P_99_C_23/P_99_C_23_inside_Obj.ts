export type ObjectFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';



export interface IProps {

  imageUrl: string;

  fit?: ObjectFit;

}