// This file is for interfacing with the U9_domain layer.



interface Gift {

  id: string;

  name: string;

  imageUrl: string;

}



interface Favorability {

  currentPoints: number;

  pointsForNextLevel: number;

}



export interface CharacterData {

  id: string;

  name: string;

  imageUrl: string;

  bio: string;

  favorabilityLevel: number;

  gifts: Gift[];

  favorability: Favorability;

}