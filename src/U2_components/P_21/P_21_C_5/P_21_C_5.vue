<template>
  <div class="mask-container" ref="containerRef" @click="handleInteraction">
    <div 
      class="static-layer" 
      :style="{ opacity: isWebglReady ? 0 : 1 }"
    >
      <img src="/static/masks/0.png" class="placeholder-img" draggable="false" />
    </div>

    <div ref="canvasContainer" class="webgl-overlay"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import gsap from 'gsap';

// === Props 定义 ===
const props = defineProps<{
  clearedCount: number; // 当前撕掉了几层 (0-6)
  isRevealed: boolean;  // 是否完全揭开
}>();

// === 核心配置 ===
const TOTAL_STRIPS = 6;     
// 0.0 不重叠，依靠 Shader 中的像素扩张算法消除缝隙
const OVERLAP_RATIO = 0.0; 

// === 状态管理 ===
const containerRef = ref<HTMLElement | null>(null);
const canvasContainer = ref<HTMLElement | null>(null);
const isWebglReady = ref(false);
const activeIndex = ref(0);

// === Three.js 实例 ===
let scene: THREE.Scene;
let camera: THREE.OrthographicCamera;
let renderer: THREE.WebGLRenderer;
let strips: THREE.Mesh[] = []; 
let rafId: number;

// =================================================================
// Vertex Shader: 极细卷曲几何计算
// =================================================================
const vertexShader = `
  varying vec2 vUv;
  varying float vShadow;
  
  uniform float uProgress;     // 0.0 -> 1.0+ (撕开进度)
  uniform float uCurlAngle;    // 随机微旋角度，增加自然感
  
  mat2 rotate2d(float _angle){
      return mat2(cos(_angle),-sin(_angle),
                  sin(_angle),cos(_angle));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    
    // --- 卷曲逻辑 ---
    // limit 控制卷轴位置：从右下向左上移动
    float limit = 1.6 - uProgress * 4.2;
    
    // 引入微小的随机旋转
    vec2 rotatedPos = rotate2d(uCurlAngle) * pos.xy;
    float dist = rotatedPos.x - limit;
    
    if (dist > 0.0) {
      // 🔴 核心配置：极小卷曲半径 (Micro-Radius)
      // 0.04 的半径会让纸张卷得非常紧，几乎像一根细线，最大程度减少遮挡
      float radius = 0.04; 
      float theta = dist / radius;
      
      // 圆柱投影公式
      float tx = limit + radius * sin(theta);
      float tz = radius * (1.0 - cos(theta));
      
      pos.x = tx;
      pos.z = tz;
      
      // Y轴微量挤压，模拟纸张受力形变
      pos.y += sin(theta) * 0.02 * uProgress;
    }
    
    // 阴影范围极小，保持画面干净
    vShadow = smoothstep(0.0, 0.2, pos.z);
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// =================================================================
// Fragment Shader: 纹理采样与缝隙修复
// =================================================================
const fragmentShader = `
  uniform sampler2D uMap;
  uniform vec2 uTexel;
  varying vec2 vUv;
  varying float vShadow;
  
  // 像素扩张函数：用于消除 0.0 重叠下的缝隙
  // 原理：如果当前像素透明，就取周围最不透明的像素颜色
  vec4 pick(vec4 a, vec4 b) {
    return b.a > a.a ? b : a;
  }

  void main() {
    vec4 texColor = texture2D(uMap, vUv);

    // 🔴 缝隙修复算法 (Anti-Gap Logic)
    // 如果采样到了透明像素（可能是切片边缘的抗锯齿导致），强制向周围采样
    if (texColor.a < 0.98) {
      vec2 t = uTexel;
      // 8邻域采样 + 纵向深度采样
      texColor = pick(texColor, texture2D(uMap, vUv + vec2( t.x, 0.0)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(-t.x, 0.0)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(0.0,  t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(0.0, -t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2( t.x,  t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(-t.x,  t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2( t.x, -t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(-t.x, -t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(0.0,  2.0 * t.y)));
      texColor = pick(texColor, texture2D(uMap, vUv + vec2(0.0, -2.0 * t.y)));
    }
    
    // 剔除完全透明像素
    if(texColor.a < 0.01) discard;

    vec3 finalColor;

    if (gl_FrontFacing) {
      // === 正面 ===
      // 极轻微的阴影，保持原图色彩
      finalColor = texColor.rgb * (1.0 - vShadow * 0.2);
    } else {
      // === 背面 (卷起部分) ===
      // 🔴 核心配置：纯亮白背面
      // 彻底消除“蓝色/黑色”视觉残留
      vec3 paperBack = vec3(0.99, 0.99, 0.99); 
      // 几乎无阴影，让背面看起来像光照充足的白纸
      finalColor = paperBack * (1.0 - vShadow * 0.05);
    }
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// =================================================================
// Three.js 初始化与渲染循环
// =================================================================
const initThree = () => {
  if (!canvasContainer.value) return;
  
  const width = canvasContainer.value.clientWidth;
  const height = canvasContainer.value.clientHeight;

  // 1. Scene
  scene = new THREE.Scene();
  
  // 2. Camera (正交相机，保证无透视畸变)
  const aspect = width / height;
  const frustumHeight = 2.0; 
  camera = new THREE.OrthographicCamera(
    -frustumHeight * aspect / 2,
    frustumHeight * aspect / 2,
    frustumHeight / 2,
    -frustumHeight / 2,
    0.1,
    100
  );
  camera.position.z = 10;

  // 3. Renderer
  renderer = new THREE.WebGLRenderer({ 
    alpha: true, 
    antialias: true, 
    premultipliedAlpha: true 
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvasContainer.value.appendChild(renderer.domElement);

  // 4. Load Texture (单图加载模式)
  const loader = new THREE.TextureLoader();
  // 🔴 确保此路径下有您的 0.png 图片
  loader.load('/static/masks/0.png', (tex) => {
    // 纹理设置：边缘钳制(Clamp)防止重复，预乘透明处理边缘
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.premultiplyAlpha = true;
    
    // 生成切片网格
    createStrips(tex, aspect);
    
    // 标记就绪，隐藏 DOM 静态层
    isWebglReady.value = true;
    syncState();
  });

  animate();
};

// 🔴 绝对均匀分布生成器
const createStrips = (textureMap: THREE.Texture, aspect: number) => {
  const totalHeightUnit = 2.0; // WebGL 视口总高度 (-1 到 1)
  const meshWidth = 2.0 * aspect * 1.01; // 稍微宽一点防止边缘露底
  
  // 1. 强制等分高度：数学上的绝对平均
  const stripHeight = totalHeightUnit / TOTAL_STRIPS; // 2.0 / 6

  for (let index = 0; index < TOTAL_STRIPS; index += 1) {
    // 2. 几何体 (高密度分段以支持平滑卷曲)
    const geometry = new THREE.PlaneGeometry(meshWidth, stripHeight, 120, 1);

    // 3. 计算 UV 坐标 (强制等分采样)
    // 假设 0.png 是一张完整的长图，我们需要将它垂直切成 6 份
    // WebGL UV 坐标系: 0 在下，1 在上
    const uvStep = 1.0 / TOTAL_STRIPS;
    const vBottom = 1.0 - ((index + 1) * uvStep);
    const vTop = 1.0 - (index * uvStep);
    
    remapUV(geometry, vBottom, vTop);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uMap: { value: textureMap },
        // 传入纹理像素尺寸，用于 Shader 中的邻域采样
        uTexel: { value: new THREE.Vector2(1 / Math.max(1, (textureMap.image as HTMLImageElement)?.width || 1), 1 / Math.max(1, (textureMap.image as HTMLImageElement)?.height || 1)) },
        uProgress: { value: 0.0 },
        // 随机微旋角度 (-0.05 ~ 0.05 弧度)
        uCurlAngle: { value: (Math.random() - 0.5) * 0.1 }
      },
      side: THREE.DoubleSide,
      transparent: true,
    });
    // 关闭深度写入，避免透明切片间的遮挡错误
    material.depthTest = false;
    material.depthWrite = false;

    const mesh = new THREE.Mesh(geometry, material);
    
    // 4. 定位 (强制等分定位)
    const topY = 1.0 - (index * stripHeight);
    const centerY = topY - (stripHeight / 2);
    
    mesh.position.y = centerY;
    // Z轴微调确保渲染顺序 (上层在前)
    mesh.position.z = (TOTAL_STRIPS - index) * 0.01;

    scene.add(mesh);
    strips.push(mesh);
  }
};

// UV 重映射工具函数
const remapUV = (geometry: THREE.PlaneGeometry, v0: number, v1: number) => {
  const uv = geometry.attributes.uv as THREE.BufferAttribute | undefined;
  if (!uv) return;
  const dv = v1 - v0;
  for (let i = 0; i < uv.count; i += 1) {
    const u = uv.getX(i);
    const v = uv.getY(i); // 原始 v 是 0~1
    // 线性插值映射到 v0~v1
    uv.setXY(i, u, v0 + v * dv);
  }
  uv.needsUpdate = true;
};

// =================================================================
// 动画控制逻辑
// =================================================================

const animate = () => {
  rafId = requestAnimationFrame(animate);
  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
};

const tearNext = () => {
  if (activeIndex.value >= TOTAL_STRIPS) return;

  const targetStrip = strips[activeIndex.value];
  if (!targetStrip) return;

  const mat = targetStrip.material as THREE.ShaderMaterial;
  
  // 使用 GSAP 执行撕裂动画
  gsap.to(mat.uniforms.uProgress, {
    value: 1.6, // 1.6 确保完全卷出屏幕
    duration: 1.0, 
    ease: "power2.inOut", 
    onComplete: () => {
      targetStrip.visible = false; // 动画结束后隐藏以节省性能
    }
  });

  activeIndex.value++;
};

const syncState = () => {
  if (!strips.length) return;
  
  strips.forEach((strip, index) => {
    const mat = strip.material as THREE.ShaderMaterial;
    if (index < props.clearedCount) {
      // 已经撕掉的
      mat.uniforms.uProgress.value = 1.6;
      strip.visible = false;
    } else {
      // 还没撕掉的
      mat.uniforms.uProgress.value = 0.0;
      strip.visible = true;
    }
  });
  activeIndex.value = props.clearedCount;
};

// === 监听外部 Props 变化 ===
watch(() => props.clearedCount, (newVal, oldVal) => {
  if (newVal > (oldVal || 0)) {
    // 触发撕裂动画
    const diff = newVal - activeIndex.value;
    for (let i = 0; i < diff; i++) tearNext();
  } else {
    // 重置或初始化状态
    syncState();
  }
});

watch(() => props.isRevealed, (val) => {
  if (val) {
    // 全部揭开
    strips.forEach((strip, index) => {
      if (strip.visible) {
        activeIndex.value = index;
        tearNext();
      }
    });
  }
});

const handleInteraction = () => {
  // 可以在此添加调试逻辑或点击反馈
};

// === 生命周期钩子 ===
onMounted(() => {
  initThree();
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
  window.removeEventListener('resize', onResize);
  if (renderer) renderer.dispose();
  if (scene) scene.clear();
});

const onResize = () => {
  if (!canvasContainer.value || !camera || !renderer) return;
  const width = canvasContainer.value.clientWidth;
  const height = canvasContainer.value.clientHeight;
  const aspect = width / height;
  
  const frustumHeight = 2.0;
  camera.left = -frustumHeight * aspect / 2;
  camera.right = frustumHeight * aspect / 2;
  camera.top = frustumHeight / 2;
  camera.bottom = -frustumHeight / 2;
  camera.updateProjectionMatrix();
  
  renderer.setSize(width, height);
};
</script>

<style scoped>
.mask-container {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 10;
  overflow: hidden;
  background: transparent;
}

.static-layer {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  transition: opacity 0.3s ease-out;
  z-index: 1;
}

.placeholder-img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}

.webgl-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 2;
  pointer-events: none;
}
</style>