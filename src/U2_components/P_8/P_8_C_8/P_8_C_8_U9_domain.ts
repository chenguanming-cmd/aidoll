// This file is for interfacing with the U9_domain layer.

// Reflects the domain specified in the YAML.



export const CharacterDomain = {

  name: 'Character',

};



export interface ICharacterData {

  id: string;

  name: string;

  giftCount: number;

  affinity: number;

}