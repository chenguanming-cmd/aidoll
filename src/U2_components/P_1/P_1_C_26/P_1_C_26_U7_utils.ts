// P_1_C_26_U7_utils.ts
// Defines the props interface for the matched library component CL_25 (Drawer).

type DoneFn = (cancel?: boolean) => void;

export interface CL_25_Props {
  modelValue?: boolean;
  appendToBody?: boolean;
  appendTo?: string | HTMLElement;
  lockScroll?: boolean;
  beforeClose?: (done: DoneFn) => void;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  openDelay?: number;
  closeDelay?: number;
  destroyOnClose?: boolean;
  modal?: boolean;
  direction?: 'rtl' | 'ltr' | 'ttb' | 'btt';
  showClose?: boolean;
  size?: number | string;
  title?: string;
  withHeader?: boolean;
  modalClass?: string;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  zIndex?: number;
  headerAriaLevel?: string;
}