export interface IProps {
  visible: boolean;
}

export interface IEmits {
  (e: 'openShare'): void;
  (e: 'navigateFavorites'): void;
  (e: 'openGifts'): void;
  (e: 'openEmojis'): void;
  (e: 'closeMenu'): void; // 新增
}