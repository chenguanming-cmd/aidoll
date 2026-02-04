export interface IPriceData {
  amount: number;
  currency: 'diamond' | 'gold'; // 使用货币类型代替直接的icon路径
}

export interface IProps {
  priceData: IPriceData;
}