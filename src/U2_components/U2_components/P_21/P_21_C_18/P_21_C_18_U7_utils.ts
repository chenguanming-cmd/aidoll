// P_21_C_18_U7_utils.ts

/* ---------------- 轻量 2D Perlin 噪声 ---------------- */
export class Perlin2D {
  private perm: number[] = [];
  constructor(seed = Math.random()) {
    const p: number[] = [];
    for (let i = 0; i < 256; i++) p[i] = i;
    let n = 256;
    let s = Math.floor(seed * n);
    while (n--) {
      const i = (s + 31) % (n + 1);
      const r = p[i];
      p[i] = p[n];
      p[n] = r;
      s = (s * 1664525 + 1013904223) >>> 0;
    }
    this.perm = p.concat(p);
  }
  private fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
  private lerp(t: number, a: number, b: number) { return a + t * (b - a); }
  private grad(hash: number, x: number, y: number) {
    switch (hash & 3) {
      case 0: return  x + y;
      case 1: return -x + y;
      case 2: return  x - y;
      default: return -x - y;
    }
  }
  noise(x: number, y: number) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    const u = this.fade(x);
    const v = this.fade(y);
    const A = this.perm[X] + Y;
    const B = this.perm[X + 1] + Y;
    const res = this.lerp(
      v,
      this.lerp(u, this.grad(this.perm[A], x, y), this.grad(this.perm[B], x - 1, y)),
      this.lerp(u, this.grad(this.perm[A + 1], x, y - 1), this.grad(this.perm[B + 1], x - 1, y - 1))
    );
    // 映射到 0..1
    return (res + 1) / 2;
  }
}

/* ---------------- 粒子类 ---------------- */
export class Particle {
  x: number; y: number;
  velX: number; velY: number;
  velocity: number;
  radius: number;
  explode: boolean;

  friction = 0.9;
  decay = Math.random() * 0.01 + 0.90; // 0.90~0.91
  gravity = 0;                         // 默认不启用重力拖拽

  constructor(opts: {
    x: number; y: number;
    direction: number; velocity: number; radius: number; explode: boolean;
  }) {
    const { x, y, direction, velocity, radius, explode } = opts;
    this.x = x; this.y = y;
    this.velocity = velocity;
    this.velX = Math.cos(direction) * velocity;
    this.velY = Math.sin(direction) * velocity;
    this.radius = radius;
    this.explode = explode;
  }

  update() {
    this.x += this.velX;
    this.y += this.velY;
    this.velX *= this.friction;
    this.velY *= this.friction;
    this.velocity *= this.friction;

    // 如需重力效果可开启
    // this.velY += this.gravity;
    // this.gravity += 0.05;

    this.radius *= this.decay;
  }

  isDead() {
    return this.radius <= 0.1 || this.velocity <= 0.1;
  }
}
