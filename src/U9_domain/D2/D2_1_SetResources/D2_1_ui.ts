// U9_domain/D2/D2_1_SetResources/D2_1_ui.ts

import { ResourceManifest, BeatData } from '../../D2_common_types';;

/**
 * The data structure that D2_1_core.ts outputs to the store (S_20_1).
 * UI components can subscribe to this data to display resource information.
 */
export type ResourceStorePayload = ResourceManifest & { beats: BeatData[] };