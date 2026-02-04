export interface ScrollToOptions {
  left?: number;
  top?: number;
  behavior?: 'auto' | 'smooth';
}

export interface IProps {
  width?: string | number;
  // MODIFIED: Renamed 'height' to 'containerHeight'.
  containerHeight?: string | number; 
  maxHeight?: string | number;
  native?: boolean;
  always?: boolean;
  noresize?: boolean;
  tag?: string;
}