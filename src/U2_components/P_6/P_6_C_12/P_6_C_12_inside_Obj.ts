export interface IMessage {
  id: number;
  type: 'character' | 'user';
  contentType: 'text' | 'image' | 'sticker' | 'emoji' | 'ai';
  content: string;
  /** 可选：图片缩放（0~1），P_6_C_13 使用 */
  imageScale?: number;
  /** 可选：入场弹跳动画标志，P_6_C_13 使用 */
  animatePop?: boolean;
}

export interface IProps {
  messages: IMessage[];
  /** 父组件传入：角色是否“打字中” */
  isTyping?: boolean;
}
