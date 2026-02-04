// P_11_C_12_inside_Obj.ts

export interface IProps {
  disabled?: boolean;
}

export type IEmits = {
  (e: 'click'): void;
};

// [新增] 定义分享数据的结构
export interface IShareData {
  imageUrl: string;
  qrCodeUrl: string;
  shareUrl: string;
  rewardText: string;
}