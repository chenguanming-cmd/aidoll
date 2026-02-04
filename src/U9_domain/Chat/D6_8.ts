// U9_domain/Chat/D6_8.ts
export const D6_8 = {
  type: "DrawFormCreated",
  exec(mutex: string[], nonMutex: string[], weights: Record<string, number>) {
    // 只保留已解锁的权重项
    const form = {
      mutex: mutex.map(k => ({ key: k, weight: weights[k] ?? 0 })),
      nonMutex: nonMutex.map(k => ({ key: k, prob: weights[k] ?? 0 }))
    };
    return { form, at: Date.now() };
  }
};