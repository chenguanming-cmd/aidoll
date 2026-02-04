export interface IAvatarItem {
  id: string;
  src: string;
  type: 'system';
  [key: string]: any; // 允许其他扩展属性
}

export interface IProps {
  itemData: IAvatarItem;
}

// 修改 payload 类型为 IAvatarItem
export type IEmits = {
  (e: 'select', payload: IAvatarItem): void;
}