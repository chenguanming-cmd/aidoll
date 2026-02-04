// This file is for interfacing with the U10_service layer.

// It relates to the 'StoryService' within the 'Catalog' domain.

import { Story } from './P_7_C_5_U9_domain';



export const StoryService = {

  async getRecentlyViewedStories(): Promise<Story[]> {

    console.log('Fetching from StoryService...');

    return [];

  }

};