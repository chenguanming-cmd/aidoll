export interface LockedCharacter {
  id: string | number;
  name: string;
  avatar: string; // [Fix] Changed from avatarUrl to match P_8.vue mapping
  [key: string]: any;
}

export interface IProps {
  /**
   * [FID_P8_C14_001] 未解锁角色列表
   */
  lockedCharacters: LockedCharacter[];
  
  direction?: 'horizontal' | 'vertical';
}