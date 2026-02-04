import { SharingService } from './P_19_C_3_U10_service';



interface ShareBehaviorPayload {

  cardId: string;

}



export function triggerShareBehavior(payload: ShareBehaviorPayload) {

  console.log(`[API] Triggering behavior B-328 with payload:`, payload);

  return SharingService.trigger(payload);

}