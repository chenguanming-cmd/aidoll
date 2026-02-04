// U9_domain/Chat/utils.ts
// 安全表达式求值（仅允许数字、()+-*/、变量 K,S,X,M,Y,Z,B,E）
export function evalFormula(expr: string | number, vars: Record<string, number>): number {
  if (typeof expr === "number") return expr;
  if (expr === "0") return 0;
  const sanitized = (expr || "").replace(/\s+/g, "");
  if (!/^[0-9+\-*/().KSMYZBE]*$/.test(sanitized)) {
    throw new Error("Illegal formula: " + expr);
  }
  const rep = sanitized
    .replace(/K/g, String(vars.K))
    .replace(/S/g, String(vars.S))
    .replace(/X/g, String(vars.X))
    .replace(/M/g, String(vars.M))
    .replace(/Y/g, String(vars.Y))
    .replace(/Z/g, String(vars.Z))
    .replace(/B/g, String(vars.B))
    .replace(/E/g, String(vars.E));
  // eslint-disable-next-line no-new-func
  const val = Function(`"use strict"; return (${rep});`)();
  return Number.isFinite(val) ? Number(val) : 0;
}

export function clamp01(x: number) { return Math.max(0, Math.min(1, x)); }

// 可回溯 RNG
export class RNG {
  private seed: number;
  constructor(seed: number) { this.seed = seed >>> 0; }
  next() { // xorshift32
    let x = this.seed;
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    this.seed = x >>> 0;
    return (this.seed % 1_000_000) / 1_000_000;
  }
  pickWeighted<T>(items: { item: T; w: number }[]) {
    const sum = items.reduce((s, it) => s + Math.max(0, it.w), 0);
    if (sum <= 0) return null;
    let r = this.next() * sum;
    for (const it of items) {
      r -= Math.max(0, it.w);
      if (r <= 0) return it.item;
    }
    return items[items.length - 1].item;
  }
  hit(p: number) { return this.next() < clamp01(p); }
}