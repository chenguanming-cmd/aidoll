import { Component } from 'vue';



// No specific props are defined in the control section for this component.

// Library component props can be added here if needed for customization.

export interface IProps {

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  circle?: boolean;

  icon?: string | Component;

}