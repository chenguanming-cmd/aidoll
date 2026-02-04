import { appNavigate } from '../../../U5_router/U5_router';



export function navigateToLink(link: string) {

  if (link) {

    appNavigate(link);

  } else {

    console.warn('Navigation attempt with no link provided.');

  }

}