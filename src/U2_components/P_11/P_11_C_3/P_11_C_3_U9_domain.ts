import { ICollectibleData } from './P_11_C_3_inside_Obj';



export function validateCollectibleData(data: ICollectibleData) {

  const requiredFields: (keyof ICollectibleData)[] = [

    'type', 'assetUrl', 'stickerUrl', 'logoUrl', 'rarity', 'description', 'characterName'

  ];

  

  for (const field of requiredFields) {

    if (data[field] === null || data[field] === undefined) {

      console.error(`Collectible data validation failed: missing field '${field}'`);

      return false;

    }

  }

  

  return true;

}