export interface IEmoji {
  id: string;
  url: string;
}

export interface IProps {
  emojiData?: IEmoji; // Changed to optional
}

export interface IEmits {
  (e: 'click', payload: { emojiId: string; emojiUrl: string }): void;
}