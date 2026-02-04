import { UIService } from './P_19_C_6_U10_service';



interface UIClosePayload {

  componentId: string;

}



export function closeUIElement(payload: UIClosePayload) {

  console.log(`[API] Triggering UI close for behavior B-330`);

  return UIService.close(payload);

}