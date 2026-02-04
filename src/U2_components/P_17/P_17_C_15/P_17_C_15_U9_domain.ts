import { UIService } from './P_17_C_15_U10_service';

/**
 * Interface to the UI domain.
 * This abstracts underlying UI service calls.
 */
export const UI = {
  showBenefitsPopup: () => {
    // In a real app, you might pass a specific popup identifier
    return UIService.showPopup('benefitsComparison');
  },
};