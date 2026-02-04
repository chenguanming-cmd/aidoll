import { CSSProperties } from 'vue';

export interface ICharacterSet {
  villainImgUrl: string;
  heroineImgUrl: string;
  actTitle: string;
}

export interface IProps {
  // [FID_P4_C2_001]
  characterSets: ICharacterSet[];
  
  // [FID_P4_C2_002]
  currentIndex: number;

  // Optional UI props
  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: 'always' | 'hover' | 'never';
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}