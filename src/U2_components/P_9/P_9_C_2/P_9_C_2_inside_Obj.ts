// Defined based on the library component CL_60 (Tabs) and control props

export interface IProps {

  // Component-specific props

  active?: boolean;



  // Props from library component CL_60

  'model-value'?: string | number;

  type?: 'card' | 'border-card';

  closable?: boolean;

  addable?: boolean;

  tabPosition?: 'top' | 'right' | 'bottom' | 'left';

  beforeLeave?: (activeName: string | number, oldActiveName: string | number) => Promise<void> | boolean;

  label?: string;

  name?: string | number;

  disabled?: boolean;

  lazy?: boolean;

}



// Interfaces for library component events, if needed for typing

export interface TabsPaneContext {

  uid: number;

  props: {

    label: string;

    name: string | number;

    disabled: boolean;

  };

  // other properties...

}