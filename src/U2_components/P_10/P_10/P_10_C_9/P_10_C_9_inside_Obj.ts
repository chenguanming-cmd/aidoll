export interface Item {

  id: string;

  [key: string]: any;

}



export interface ItemClickPayload {

  itemId: string;

  itemData: object;

}



export type ContextType = 'Card' | 'Script' | 'Video';



export interface IProps {

  items: Item[];

  loading: boolean;

  contextType: ContextType;

}



export type IEmits = (e: 'itemClick', payload: ItemClickPayload) => void;