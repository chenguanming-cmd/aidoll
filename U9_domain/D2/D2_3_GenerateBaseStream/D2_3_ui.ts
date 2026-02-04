// U9_domain/D2/D2_3_GenerateBaseStream/D2_3_ui.ts

import { BaseFrameStream } from '../../D2_common_types';;

/**
 * The data structure output to the store (S_20_2 / S_20_3).
 * The UI can use this object, particularly the embedded timeline,
 * to orchestrate the animations of the P_20_C_2/3/4 components in real-time.
 */
export type BaseStreamStorePayload = BaseFrameStream;