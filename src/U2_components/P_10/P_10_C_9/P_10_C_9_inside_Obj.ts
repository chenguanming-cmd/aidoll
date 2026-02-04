// ============================================================================
// File: src/U2_components/P_10/P_10_C_9/P_10_C_9_inside_Obj.ts
// ============================================================================

export interface ItemData {
  id: string;
  imageUrl?: string;
  name?: string;
  level?: string | number;
  [key: string]: any;
}

// [Fix] Add Item alias for use in control.ts
export type Item = ItemData;

export type ContextType = 'Card' | 'Script' | 'Video';

export interface IProps {
  // [Fix] Add missing props definitions matching the default values in Vue
  items: ItemData[];
  loading: boolean;
  
  // [Fix] Ensure shadow is defined (optional or required based on usage)
  shadow?: string; 
  
  // [Fix] itemData is likely not a direct prop of C_9 (C_9 is a list), 
  // but if it is passed, keep it. 
  // However, based on C_9 logic, it iterates items. 
  // We keep it optional to prevent breakage if inherited.
  itemData?: ItemData; 
  
  contextType: ContextType;
}

// [Fix] Define Payload structure
export interface ItemClickPayload {
  itemId: string;
  itemData: ItemData;
}

// [Fix] Define IEmits specifically for defineEmits<IEmits>
export type IEmits = {
  (e: 'itemClick', payload: ItemClickPayload): void;
};