import { getUserProfile } from './P_12_C_1_U10_service';



export function fetchUserProfile(userId: string) {

  return getUserProfile(userId);

}