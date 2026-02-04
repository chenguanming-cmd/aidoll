import { useBadge } from './P_1_C_20_U7_utils';

export function useControl(props: any) {
  const { badgeClasses } = useBadge(props);

  return {
    badgeClasses,
  };
}