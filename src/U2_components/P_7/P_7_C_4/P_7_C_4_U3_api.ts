import { StoryService } from './P_7_C_4_U10_service';



export async function fetchLatestStories() {

  try {

    const response = await StoryService.getLatestStories();

    return response;

  } catch (error) {

    console.error('Failed to fetch latest stories:', error);

    throw error;

  }

}