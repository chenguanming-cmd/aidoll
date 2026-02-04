// U4_stores/S_105/S_6_5.ts
// 分享/收藏（消息内操作）
const favorites = new Set<string>();

export const S_6_5 = {
  toggleFavorite(messageId: string) {
    if (favorites.has(messageId)) favorites.delete(messageId);
    else favorites.add(messageId);
    return favorites.has(messageId);
  },
  isFavorite(messageId: string) { return favorites.has(messageId); },
  listFavorites() { return Array.from(favorites.values()); }
};