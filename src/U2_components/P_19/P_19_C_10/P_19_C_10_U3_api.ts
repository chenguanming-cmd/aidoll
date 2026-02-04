import { SharingService } from './P_19_C_10_U10_service';



interface SharePayload {

  platform: string;

  url: string;

}



export function shareOnPlatform(payload: SharePayload) {

  console.log(`[API] Triggering share for behavior B-333`);

  return SharingService.share(payload);

}