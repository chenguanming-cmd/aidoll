import { useViewportScaler } from '../../../U7_utils/Z_1';
import { usePopup } from '../../../U7_utils/Z_2';

export function useSharedUtils() {
  // As per the notes in the YAML, this component may use these shared utilities.
  return {
    useViewportScaler,
    usePopup,
  };
}