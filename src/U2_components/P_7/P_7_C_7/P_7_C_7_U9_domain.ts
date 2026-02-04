// This file is for interfacing with the U9_domain layer.

export interface CarouselCardItem {

  id: string | number;

  imageUrl: string;

  title: string;

  isHot?: boolean;

  isNew?: boolean;

}