import { StoryService } from './P_7_C_2_U10_service';



export async function fetchStoryCategories() {

  try {

    const response = await StoryService.getStoryCategories();

    return response;

  } catch (error) {

    console.error('Failed to fetch story categories:', error);

    return [];

  }

}