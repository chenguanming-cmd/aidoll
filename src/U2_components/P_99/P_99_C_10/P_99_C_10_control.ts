import { navigateToUserPage } from './P_99_C_10_U5_router';
import { IEmits } from './P_99_C_10_inside_Obj';

export function useControl(props: any, emit: IEmits) {
  const handleClick = () => {
    // Emit the 'select' event for the parent component to handle the UI change.
    emit('select');
    
    // Navigate to the corresponding page.
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}