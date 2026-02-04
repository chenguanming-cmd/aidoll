// This file is for interfacing with the U9_domain layer.

// Defines the data structure for a character in the list.



export interface Character {

  id: string | number;

  name: string;

  avatarUrl: string;

  isUnlocked: boolean;

  // Other character properties can be added here

}