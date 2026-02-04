export function seededRand(seed: number) {
// 简易稳定随机：可重复
const x = Math.sin(seed * 9301 + 49297) * 233280
return x - Math.floor(x)
}


export function clamp(v: number, a: number, b: number) {
return Math.max(a, Math.min(b, v))
}