import { IProps } from './P_14_C_1_inside_Obj';

import { navigateToLink } from './P_14_C_1_U5_router';



export function useControl(props: IProps) {

  const handleButtonClick = () => {

    if (props.messageDetails && props.messageDetails.navigationLink) {

      navigateToLink(props.messageDetails.navigationLink);

    }

  };



  return {

    handleButtonClick,

  };

}