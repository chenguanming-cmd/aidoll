import { appNavigate } from '../../../U5_router/U5_router';



export function navigateToStoryDetail(storyData: any) {

  // Assuming the story data has an ID for navigation

  if (storyData && storyData.id) {

    appNavigate(`story/${storyData.id}`);

  }

}