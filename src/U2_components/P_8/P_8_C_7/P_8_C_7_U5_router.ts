// This file is used for defining interfaces with the U5_router layer.

// Routing logic is handled in the control file.

import { appNavigate } from '../../../U5_router/U5_router';



export function goToComponentPage() {

  appNavigate('P_8_C_7');

}