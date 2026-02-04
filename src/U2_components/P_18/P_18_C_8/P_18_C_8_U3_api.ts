import { closePopupInDomain } from './P_18_C_8_U9_domain';



// This function could be theoretically called by a parent component

// that listens to the 'close' event.

export function closePopupApi() {

  try {

    closePopupInDomain();

  } catch (error) {

    console.error("API call to close popup failed", error);

    throw error;

  }

}