import { CarouselCardItem } from './P_7_C_7_U9_domain';



export interface IProps {

  items: CarouselCardItem[];

  height?: string;

  initialIndex?: number;

  trigger?: 'hover' | 'click';

  autoplay?: boolean;

  interval?: number;

  indicatorPosition?: '' | 'none' | 'outside';

  arrow?: 'always' | 'hover' | 'never';

  type?: '' | 'card';

  direction?: 'horizontal' | 'vertical';

}