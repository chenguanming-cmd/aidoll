export interface IEmoji {

  id: string;

  url: string;

}



export interface IProps {

  visible: boolean;

  emojis: IEmoji[];

}



export interface IEmojiPayload {

  emojiId: string;

  emojiUrl: string;

}



export interface IEmits {

  (e: 'selectEmoji', payload: IEmojiPayload): void;

  (e: 'close'): void;

}