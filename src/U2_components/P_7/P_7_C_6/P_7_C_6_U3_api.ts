import { CatalogStoryServiceAPI } from '../../../U3_api/U3_api';



// Fetches the data needed for the card grids.

export function fetchGridData() {

  return CatalogStoryServiceAPI.triggerBehavior('B-197');

}