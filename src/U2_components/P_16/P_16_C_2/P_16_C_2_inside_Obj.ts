import { CSSProperties } from 'vue';

export interface IPackageData {
  id: string;
  price: number;
  diamondAmount: number;
  gifUrl: string;
  [key: string]: any;
}

export interface IProps {
  // [FID_P16_C2_001]
  packageData: IPackageData;
  // [FID_P16_C2_002]
  isSelected: boolean;
  shadow?: 'always' | 'hover' | 'never';
  bodyStyle?: CSSProperties;
  bodyClass?: string;
}

export interface IEmits {
  (e: 'select', payload: { packageId: string }): void;
}