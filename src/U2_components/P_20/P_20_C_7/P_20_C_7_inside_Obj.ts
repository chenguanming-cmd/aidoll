/**

 * Interface for the asset configuration object.

 * It contains all necessary configurations for playback,

 * such as the image URL, timeline, and animation keyframes.

 */

export interface IAssetConfig {

  url?: string;

  timeline?: any;

  keyframes?: any;

}



/**

 * Defines the props for the P_20_C_7 component.

 */

export interface IProps {

  assetConfig: IAssetConfig;

}