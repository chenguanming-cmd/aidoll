import { IProps } from './P_2_C_1_inside_Obj';

export function useControl(props: IProps) {
  const handleError = (event: Event) => {
    console.error('Image failed to load:', (event.target as HTMLImageElement).src);
  };
  return {
    handleError,
  };
}