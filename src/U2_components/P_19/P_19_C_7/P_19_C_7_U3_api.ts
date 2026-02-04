import { SharingService } from './P_19_C_7_U10_service';



interface SharePayload {

  platform: string;

  url: string;

}



export function shareOnPlatform(payload: SharePayload) {

  console.log(`[API] Triggering share for behavior B-331`);

  return SharingService.share(payload);

}