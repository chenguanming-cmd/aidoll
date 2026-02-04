export interface IPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  [key: string]: any; 
}

export interface IProps {
  // [FID_P16_C1_001]
  packages: IPackage[];
  // [FID_P16_C1_002]
  selectedPackageId?: string;
  // [FID_P16_C1_003]
  direction?: 'horizontal' | 'vertical';
}

export interface IEmits {
  (e: 'select', payload: { packageId: string }): void;
}