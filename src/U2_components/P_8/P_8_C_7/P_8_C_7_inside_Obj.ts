import { VNode } from 'vue';



type AlignItemsProperty = 'normal' | 'stretch' | 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'baseline';



export interface IProps {

  affinityValue: number | string;

  direction?: 'horizontal' | 'vertical';

  size?: 'small' | 'default' | 'large' | number | [number, number];

  wrap?: boolean;

  alignment?: AlignItemsProperty;

  spacer?: string | number | VNode;

  fill?: boolean;

}