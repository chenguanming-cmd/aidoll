import * as THREE from 'three';

export type StickyNoteTransitionOptions = {
  hostSelector?: string;
  durationMs?: number;
  segments?: number;
  curlRadius?: number;
  backColor?: string;
  lightDir?: { x: number; y: number; z: number };
  maxAngleRad?: number;
  frontSource?: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement;
};

const VERTEX_SHADER = `
  precision highp float;

  uniform float uProgress;
  uniform float uCurlRadius;
  uniform float uMaxAngle;
  uniform vec2  uPlaneHalfSize;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vShadow;

  vec3 rotateAroundAxis(vec3 v, vec3 axis, float ang) {
    float c = cos(ang);
    float s = sin(ang);
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
  }

  void main() {
    vUv = uv;

    vec3 pos = position;

    // 中文注解：定义“卷曲轴”的方向（沿对角线），以及与轴垂直的“卷起方向”（从右下角向左上角推进）
    vec2 axisDir2 = normalize(vec2(1.0, 1.0));   // 轴方向（平面内）
    vec2 curlDir2 = normalize(vec2(1.0, -1.0));  // 卷起推进方向（平面内，指向右下角）

    // 中文注解：把当前平面范围映射成一个“推进边界”limit（uProgress 0 时几乎不卷；1 时全卷）
    float maxCoord = (uPlaneHalfSize.x + uPlaneHalfSize.y) * 0.70710678; // (hx + hy) / sqrt(2)
    float minCoord = -maxCoord;
    float limit = mix(maxCoord, minCoord, clamp(uProgress, 0.0, 1.0));

    // 中文注解：顶点到卷曲边界的“有符号距离”（>0 才会被卷起来）
    float d = dot(pos.xy, curlDir2) - limit;

    vec3 baseNormal = vec3(0.0, 0.0, 1.0);
    vNormal = baseNormal;
    vShadow = 0.0;

    if (d > 0.0) {
      // 中文注解：把“线性距离”转成“卷曲角度”，并限制最大角度，避免自交导致闪烁
      float ang = min(d / max(1e-5, uCurlRadius), uMaxAngle);

      // 中文注解：把点投影回卷曲轴所在的“切线位置”（相当于找到卷起的起始线）
      vec2 axisPoint2 = pos.xy - curlDir2 * d;

      // 中文注解：将原本平面上的距离 d 映射成圆弧：平面内的投影长度变成 r*sin(ang)，高度变成 r*(1-cos(ang))
      vec2 curled2 = axisPoint2 + curlDir2 * (uCurlRadius * sin(ang));
      float z = uCurlRadius * (1.0 - cos(ang));

      pos.xy = curled2;
      pos.z = z;

      // 中文注解：法线也要跟着卷曲旋转，后续片元着色器才能算出真实的明暗变化
      vec3 axisDir3 = normalize(vec3(axisDir2, 0.0));
      vNormal = rotateAroundAxis(baseNormal, axisDir3, ang);

      // 中文注解：简单阴影因子（卷得越高越暗），交给片元阶段压暗正面颜色
      vShadow = smoothstep(0.0, uCurlRadius * 0.95, z);
    }

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTextureFront;
  uniform vec3 uBackColor;
  uniform vec3 uLightDir;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying float vShadow;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 L = normalize(uLightDir);
    float ndl = max(dot(N, L), 0.0);

    // 中文注解：简单光照（环境光 + 漫反射），性能开销很小，但立体感提升明显
    float ambient = 0.35;
    float diffuse = 0.65 * ndl;
    float shade = ambient + diffuse;

    if (gl_FrontFacing) {
      vec4 tex = texture2D(uTextureFront, vUv);
      vec3 col = tex.rgb * shade;
      col = col * (1.0 - 0.25 * vShadow);
      gl_FragColor = vec4(col, tex.a);
      return;
    }

    // 中文注解：背面通常是便签纸/胶层的纯色，略暗一些更真实
    vec3 back = uBackColor * (shade * 0.85);
    gl_FragColor = vec4(back, 1.0);
  }
`;

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function parseHexColor(hex: string): THREE.Color {
  try {
    return new THREE.Color(hex);
  } catch {
    return new THREE.Color('#f7e78e');
  }
}

function captureFrontTexture(
  src: StickyNoteTransitionOptions['frontSource'],
  w: number,
  h: number,
): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  const ctx = canvas.getContext('2d');
  if (ctx) {
    try {
      if (src instanceof HTMLVideoElement) {
        ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
      } else if (src instanceof HTMLImageElement) {
        ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
      } else if (src instanceof HTMLCanvasElement) {
        ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    } catch {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export async function startStickyNoteTransition(opts: StickyNoteTransitionOptions = {}): Promise<void> {
  const {
    hostSelector = '#p21-transition-layer',
    durationMs = 1200,
    segments = 80,
    curlRadius = 0.42,
    backColor = '#f7e78e',
    lightDir = { x: -0.4, y: 0.6, z: 1.0 },
    maxAngleRad = Math.PI * 1.05,
    frontSource,
  } = opts;

  let host = document.querySelector(hostSelector) as HTMLElement | null;
  if (!host) {
    const root = (document.querySelector('.game-container') as HTMLElement) || document.body;
    host = document.createElement('div');
    host.id = hostSelector.replace(/^#/, '');
    Object.assign(host.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '900',
      pointerEvents: 'none',
    } as CSSStyleDeclaration);
    root.appendChild(host);
  }
  host.innerHTML = '';

  const rect = host.getBoundingClientRect();
  const w = Math.max(1, rect.width);
  const h = Math.max(1, rect.height);

  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    display: 'block',
  } as CSSStyleDeclaration);
  host.appendChild(canvas);

  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.OrthographicCamera | null = null;
  let mesh: THREE.Mesh | null = null;
  let material: THREE.ShaderMaterial | null = null;
  let geometry: THREE.PlaneGeometry | null = null;

  let raf = 0;
  let resolveDone: (() => void) | null = null;
  let rejectDone: ((e: any) => void) | null = null;

  const done = new Promise<void>((resolve, reject) => {
    resolveDone = resolve;
    rejectDone = reject;
  });

  const cleanup = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    try { geometry?.dispose(); } catch {}
    try { material?.dispose(); } catch {}
    try { (material?.uniforms?.uTextureFront?.value as THREE.Texture | undefined)?.dispose?.(); } catch {}
    try { renderer?.dispose(); } catch {}
    geometry = null;
    material = null;
    mesh = null;
    camera = null;
    scene = null;
    renderer = null;
    if (host) host.innerHTML = '';
  };

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);

    scene = new THREE.Scene();

    // 中文注解：使用正交相机做“全屏贴片”，更像 UI 转场，不受透视畸变影响
    const aspect = w / h;
    const planeW = 2;
    const planeH = planeW / Math.max(1e-5, aspect);
    camera = new THREE.OrthographicCamera(-planeW / 2, planeW / 2, planeH / 2, -planeH / 2, -10, 10);
    camera.position.set(0, 0, 2);
    camera.lookAt(0, 0, 0);

    geometry = new THREE.PlaneGeometry(planeW, planeH, Math.max(8, segments), Math.max(8, segments));

    const frontTex = captureFrontTexture(frontSource, w, h);
    const back = parseHexColor(backColor);

    material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uProgress: { value: 0.0 },
        uCurlRadius: { value: curlRadius },
        uMaxAngle: { value: maxAngleRad },
        uPlaneHalfSize: { value: new THREE.Vector2(planeW / 2, planeH / 2) },
        uTextureFront: { value: frontTex },
        uBackColor: { value: new THREE.Vector3(back.r, back.g, back.b) },
        uLightDir: { value: new THREE.Vector3(lightDir.x, lightDir.y, lightDir.z) },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
    });

    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const t0 = performance.now();
    const total = Math.max(1, durationMs);

    const tick = () => {
      if (!renderer || !scene || !camera || !material) return;

      const now = performance.now();
      const t = now - t0;
      const k = Math.min(1, t / total);
      const p = easeInOutCubic(k);
      (material.uniforms.uProgress.value as number) = p;

      renderer.render(scene, camera);

      if (k >= 1) {
        cleanup();
        resolveDone?.();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
  } catch (e) {
    cleanup();
    rejectDone?.(e);
  }

  return done;
}

