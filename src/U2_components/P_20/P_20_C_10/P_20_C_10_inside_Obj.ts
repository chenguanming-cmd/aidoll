import { CSSProperties } from 'vue';



/**

 * Interface for the asset configuration object.

 * Contains graphic definitions (e.g., SVG, shape parameters), 

 * timeline, and animation keyframes.

 */

export interface IAssetConfig {

  svgContent?: string;

  style?: CSSProperties;

  timeline?: any;

  keyframes?: any;

}



/**

 * Defines the props for the P_20_C_10 component.

 */

export interface IProps {

  assetConfig: IAssetConfig;

}