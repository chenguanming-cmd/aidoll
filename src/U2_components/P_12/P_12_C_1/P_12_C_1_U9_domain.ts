interface UserProfile {

  id: string;

  name: string;

  avatarUrl: string;

}



export function processUserProfile(rawData: any): UserProfile | null {

  if (!rawData || !rawData.id) {

    return null;

  }

  return {

    id: rawData.id,

    name: rawData.name || 'Anonymous',

    avatarUrl: rawData.avatarUrl || '',

  };

}