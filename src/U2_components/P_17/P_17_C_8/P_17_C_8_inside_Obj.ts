export interface IMembershipData {

  id: string;

  price: string;

  duration: string;

  name: string;

  description: string;

}



export interface IProps {

  /**

  * An object containing all details for the Silver membership package.

  */

  membershipData: IMembershipData;

  /**

  * If true, the component displays in its 'selected' state.

  */

  isSelected: boolean;

}



export interface IEmits {

  /**

  * Fires when the card is clicked to notify the parent of the selection.

  */

  (e: 'select', payload: { membershipId: string }): void;

}