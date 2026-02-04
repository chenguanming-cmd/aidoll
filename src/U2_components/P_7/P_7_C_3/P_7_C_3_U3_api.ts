import { StoryService } from './P_7_C_3_U10_service';



export async function fetchAllStories() {

  try {

    const response = await StoryService.getAllStories();

    return response;

  } catch (error) {

    console.error('Failed to fetch all stories:', error);

    throw error;

  }

}