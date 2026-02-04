// P_1_C_28_inside_State.ts
export interface CharacterData {
  id: string;
  avatarSrc: string;
  name: string;
  level: number | string;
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
}
