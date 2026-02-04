export interface IEmoji {

  id: string;

  url: string;

}



export interface IProps {

  emojis: IEmoji[];

}



export interface IEmojiClickPayload {

  emojiId: string;

  emojiUrl: string;

}



export interface IEmits {

  (e: 'selectEmoji', payload: IEmojiClickPayload): void;

}