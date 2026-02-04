import { CSSProperties } from 'vue';



/**

 * Interface for the asset configuration object.

 * Contains text content, dynamic styles, timeline, and animation keyframes.

 */

export interface IAssetConfig {

  text?: string;

  style?: CSSProperties;

  timeline?: any;

  keyframes?: any;

}



/**

 * Defines the props for the P_20_C_15 component.

 */

export interface IProps {

  assetConfig: IAssetConfig;

}