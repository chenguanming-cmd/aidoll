// P_1_C_29_inside_State.ts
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