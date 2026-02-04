// This file is for interfacing with the U9_domain layer.

// As specified in the YAML, this component belongs to the 'Catalog' domain.

export namespace CatalogDomain {

  export interface Story {

    id: string | number;

    title: string;

    // other story properties...

  }

}