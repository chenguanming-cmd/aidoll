// This file is for interfacing with the U10_service layer.

// Based on the YAML, this component uses the StoryService.



import { IMenuItem } from './P_7_C_2_inside_Obj';



// Mock implementation of the StoryService.

// In a real application, this would make a network request.

class StoryServiceController {

  public async getStoryCategories(): Promise<IMenuItem[]> {

    console.log('Fetching story categories...');

    // Simulating a network delay

    await new Promise(resolve => setTimeout(resolve, 500));

    

    // Returning mock data as defined in the props description

    const mockData: IMenuItem[] = [

      { id: 1, name: '按角色' },

      { id: 2, name: '按主题' },

      { id: 3, name: '按系列' },

    ];

    

    return mockData;

  }

}



export const StoryService = new StoryServiceController();