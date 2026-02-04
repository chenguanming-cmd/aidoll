// U9_domain/Chat/D6_20.ts
export const D6_20 = {
  type: "ErrorCaptured",
  exec(error: unknown) {
    const info = (error instanceof Error) ? { message: error.message, stack: error.stack } : { error };
    return { ok: false, at: Date.now(), info };
  }
};