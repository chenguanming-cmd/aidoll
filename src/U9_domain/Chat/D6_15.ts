// U9_domain/Chat/D6_15.ts
export const D6_15 = {
  type: "AggregateCommitted",
  exec(snapshot: any) {
    // 这里落库你的聚合根（省略具体存储）
    return { ok: true, version: Date.now(), at: Date.now(), snapshot };
  }
};