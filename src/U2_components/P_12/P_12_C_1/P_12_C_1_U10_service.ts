import { processUserProfile } from './P_12_C_1_U9_domain';



export async function getUserProfile(userId: string) {

  try {

    // Mock API call

    const response = await new Promise(resolve => setTimeout(() => resolve({

      id: userId,

      name: 'Test User',

      avatarUrl: '/static/images/P_12/default_avatar.png'

    }), 200));



    return processUserProfile(response);

  } catch (error) {

    console.error(`Error fetching user profile for ID ${userId}:`, error);

    return null;

  }

}