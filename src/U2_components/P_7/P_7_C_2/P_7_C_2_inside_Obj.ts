export interface IMenuItem {
  id: string;
  name: string;
  [key: string]: any;
}

export interface IProps {
  /**
   * [FID_P7_C2_001] 菜单列表
   */
  items: IMenuItem[];

  /**
   * [FID_P7_C2_002] 当前激活的ID
   */
  activeId: string;
}

export type IEmits = {
  (e: 'select', payload: { id: string; data: IMenuItem }): void;
};