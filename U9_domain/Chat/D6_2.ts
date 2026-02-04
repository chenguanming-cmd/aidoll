// U9_domain/Chat/D6_2.ts
export interface AffinityState { level: number; value: number; }
export const D6_2 = {
  type: "AffinityFetched",
  exec(fetcher: () => AffinityState) {
    const s = fetcher();
    return { ...s, at: Date.now() };
  }
};