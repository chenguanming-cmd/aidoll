// P_1_C_27_inside_State.ts
export interface Character {
  id: string;
  // Other character properties would be defined here
  [key: string]: any;
}

export interface Profile {
  [key: string]: any;
}

export interface Notifications {
  [key: string]: any;
}

export interface UserState {
  isLoggedIn: boolean;
  profile: Profile | null;
  notifications: Notifications | null;
  characters: Character[];
}