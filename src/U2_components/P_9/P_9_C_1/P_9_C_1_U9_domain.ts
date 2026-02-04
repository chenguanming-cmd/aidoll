// This file is for interfacing with the U9_domain layer.

// Reflects the domain specified in the YAML.



export const UserDomain = {

  name: 'User',

};



export interface IUserCollectionItem {

  id: string;

  name: string;

  type: 'Card' | 'Item';

}