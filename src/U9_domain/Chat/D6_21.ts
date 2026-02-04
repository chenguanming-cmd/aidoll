// U9_domain/Chat/D6_21.ts
export const D6_21 = {
  type: "RetryScheduled",
  exec(task: string, afterMs = 3000) {
    return { task, afterMs, at: Date.now() };
  }
};