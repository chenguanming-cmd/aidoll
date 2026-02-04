export interface IMessage {
  contentType: 'text' | 'image' | 'sticker' | 'emoji' | 'ai';
  content: string;
  imageScale?: number;
  animatePop?: boolean;   // ← 新增
}

export interface IProps {
  message: IMessage;
  isNewest?: boolean;
}
