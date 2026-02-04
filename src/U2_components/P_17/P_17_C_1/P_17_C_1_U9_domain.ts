import * as MembershipService from './P_17_C_1_U10_service';



/**

 * Interface to the Store Management domain.

 * This abstracts the underlying service calls.

 */

export const StoreManagement = {

  getMembershipPackages: () => {

    return MembershipService.fetchMembershipPackages();

  },

  // Add other domain-related functions here

};