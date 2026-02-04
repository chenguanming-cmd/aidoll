import { profileService } from './P_99_C_31_U10_service';



// Corresponds to apiTriggers: behaviorId: B-166, domainName: User, serviceName: Profile

export async function fetchUserProfile() {

  try {

    console.log('Fetching user profile...');

    const userProfile = await profileService.getProfile();

    // Logic to handle the fetched profile data, e.g., update a store

    console.log('User profile fetched:', userProfile);

    return userProfile;

  } catch (error) {

    console.error('Failed to fetch user profile:', error);

  }

}