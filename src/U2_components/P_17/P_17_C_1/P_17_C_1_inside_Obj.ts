export interface IMembershipData {
  id: string;
  price: string;
  duration: string;
  name: string;
  description: string;
}

export interface IProps {
  // [FID_P17_C1_001]
  membershipData: IMembershipData;
  // [FID_P17_C1_002]
  isSelected: boolean;
}