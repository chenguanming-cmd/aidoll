export interface IProps {

  title: string;

  items: any[];

}



export interface CardProps {

  header?: string;

  footer?: string;

  bodyStyle?: any;

  shadow?: 'always' | 'hover' | 'never';

  headerClass?: string;

  bodyClass?: string;

  footerClass?: string;

}