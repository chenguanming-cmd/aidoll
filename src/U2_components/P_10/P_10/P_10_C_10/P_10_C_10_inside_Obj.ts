export interface ItemData {

  id: string;

  imageUrl?: string;

  name?: string;

  level?: string | number;

  [key: string]: any;

}



export type ContextType = 'Card' | 'Script' | 'Video';



export interface IProps {
  shadow: string;

  itemData: ItemData;

  contextType: ContextType;

}