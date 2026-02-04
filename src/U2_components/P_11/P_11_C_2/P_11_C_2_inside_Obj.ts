export interface IItemData {
  id: string;
  iconUrl: string;
}

export interface IProps {
  itemData: IItemData;
}

export type IEmits = (e: 'select', payload: { itemId: string }) => void;