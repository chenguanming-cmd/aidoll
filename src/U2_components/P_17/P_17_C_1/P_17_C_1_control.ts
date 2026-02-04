import { IProps, IMembershipData } from './P_17_C_1_inside_Obj';

import { useElementStyles } from './P_17_C_1_inside_UI';

import { crownIconPath } from './P_17_C_1_U6_assets';



export function useControl(props: IProps, emit: (event: 'select', payload: { membershipId: string }) => void) {

  const { elementStyle: crownIconStyle } = useElementStyles();

  

  const handleClick = () => {

    if (props.membershipData && props.membershipData.id) {

      emit('select', { membershipId: props.membershipData.id });

    }

  };



  return {

    handleClick,

    crownIconSrc: crownIconPath,

    crownIconStyle

  };

}