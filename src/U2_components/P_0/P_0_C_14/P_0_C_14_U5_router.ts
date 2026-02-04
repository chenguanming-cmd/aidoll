// This file is used for defining interfaces with the U5_router layer.

// We are assuming a global router service with a function 'appNavigate'.

import { appNavigate } from '../../../U5_router/U5_router';



export function navigateToPrivacyPolicy() {

  appNavigate('P_PrivacyPolicy');

}