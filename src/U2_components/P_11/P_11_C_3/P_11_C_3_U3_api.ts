import { getCollectibleData } from './P_11_C_3_U10_service';



export function fetchCollectibleData(collectibleId: string) {

  return getCollectibleData(collectibleId);

}