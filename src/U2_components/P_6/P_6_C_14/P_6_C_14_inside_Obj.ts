export interface IMessage {
  contentType: 'text' | 'image' | 'sticker' | 'emoji';
  content: string;
  /** 可选：图片缩放（0~1），与角色气泡保持一致 */
  imageScale?: number;
  /** 可选：入场弹跳动画标志，用于礼物动效 */
  animatePop?: boolean;
}

export interface IProps {
  message: IMessage;
  isNewest?: boolean;
}
