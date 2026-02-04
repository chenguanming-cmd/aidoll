export interface IProps {

  affinityLevel: number | string;

  precision?: number;

  formatter?: (value: number) => string | number;

  title?: string;

  groupSeparator?: string;

}