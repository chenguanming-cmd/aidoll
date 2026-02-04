import { IItemData } from './P_11_C_2_inside_Obj';

import { selectCollectible } from './P_11_C_2_U10_service';





export function handleSelectCollectible(item: IItemData) {

  return selectCollectible(item.id);

}