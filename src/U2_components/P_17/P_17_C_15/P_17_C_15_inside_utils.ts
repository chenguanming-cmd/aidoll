import { Ref, Component } from 'vue';



/**

 * Props interface for the Button component (CL_9).

 */

export interface IButtonProps {

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

  icon?: string | Component;

  color?: string;

  tag?: string | Component;

}



/**

 * Events interface for the Button component (CL_9).

 */

export interface IButtonEvents {

  onClick?: (evt: MouseEvent) => void;

}



/**

 * Slots interface for the Button component (CL_9).

 */

export interface IButtonSlots {

  default?: any;

  loading?: any;

  icon?: any;

}



/**

 * Exposed methods and properties for the Button component (CL_9).

 */

export interface IButtonExposed {

  ref?: Ref<HTMLButtonElement>;

}



/**

 * Composable function to manage Button component logic based on CL_9.

 */

export function useButton(props: IButtonProps, emit: IButtonEvents['onClick']) {

  const handleClick = (evt: MouseEvent) => {

    if (props.loading || props.disabled) {

      return;

    }

    emit?.(evt);

  };



  return {

    handleClick,

  };

}