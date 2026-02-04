import { callGetRandomStory } from './P_1_C_17_U3_api';

export const StoryService = {
  async fetchRandomStory() {
    try {
      const storyData = await callGetRandomStory();
      return storyData;
    } catch (error) {
      console.error("Error en el servicio de historias:", error);
      return null;
    }
  }
};