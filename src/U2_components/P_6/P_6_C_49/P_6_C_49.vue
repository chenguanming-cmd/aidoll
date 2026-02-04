<template>
  <div>
    <!-- 仍保留内部调试按钮；实际由父组件 ref 调用 roll() -->
    <button @click="roll" class="roll-button">Roll</button>
    <!-- 透明全屏覆盖层（不挡交互） -->
    <Teleport to="body">
      <div v-if="isVisible" class="p6c49-stage" aria-hidden="true">
        <div class="p6c49-rotate">
          <!-- 新增：包裹层负责把转轴“位移居中”，ring 专心做 rotateX -->
          <div class="p6c49-ring-wrap">
            <div class="p6c49-ring" :style="ringStyle">
              <div
                v-for="(txt, i) in posters"
                :key="i"
                class="p6c49-poster"
                :style="posterStyle(i)"
              >
                <p v-html="txt"></p>
              </div>
            </div>
          </div>
        </div>
        <!-- 上下遮罩渐隐，窗口严格以中心线为基准 -->
        <div class="slot-mask slot-mask-top"></div>
        <div class="slot-mask slot-mask-bottom"></div>
      </div>
    </Teleport>
  </div>
</template>
<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue';
/**
 * 配置
 * - RING_RADIUS: Z 轴半径（越大越“厚”）
 * - POSTERS_PER_ROW: 单列卡片数量（与步进角度相关）
 * - DURATION_MS: 动画时长（需与 CSS 过渡一致）
 */
const RING_RADIUS = 100;
const POSTERS_PER_ROW = 12;
const STEP_DEG = 360 / POSTERS_PER_ROW;
const DURATION_MS = 2000; // 2s
/** 文案（可自行替换） */
const posters = ref<string[]>([
  'Lorem Ipsum DolorLorem Ipsum Dolor<br> Sit Amet',
  'Ipsum Dolor Ipsum DolorSit<br> Amet Lorem',
  'Lorem Ipsum Dolor Sit',
  'Amet Dolor SitIpsum Dolor<br> Ipsum Lorem',
  'Lorem Ipsum Dolor<br> Sit Amet',
  'Ipsum Dolor Amet<br> Sit Lorem',
  'Dolor Amet<br> Sit Lorem Ipsum',
  'Lorem Ipsum Dolor<br> Sit Amet',
  'Dolor Sit Amet<br> Lorem',
  'Ipsum Dolor Sit<br> Amet Lorem',
  'Lorem Ipsum Dolor<br> Sit Amet',
  'Sit Amet Lorem<br> Ipsum Dolor',
]);
/** 可见性与旋转角 */
const isVisible = ref(false);
const rotX = ref(0);
/** 环整体 transform 与过渡（标准 + webkit 前缀） */
const ringStyle = computed(() => {
  const v = `rotateX(${rotX.value}deg)`;
  return {
    transform: v,
    WebkitTransform: v,
    transition: `transform ${DURATION_MS}ms linear`,
    WebkitTransition: `-webkit-transform ${DURATION_MS}ms linear`,
  };
});
/** 每张卡片的 3D 坐标（标准 + webkit 前缀） */
const posterStyle = (i: number) => {
  const t = `rotateX(${STEP_DEG * i}deg) translateZ(${RING_RADIUS}px)`;
  return {
    transform: t,
    WebkitTransform: t,
  };
};
/** 等待 1 帧，确保初始样式写入 */
const waitFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
/** 触发一次旋转 */
const roll = async () => {
  if (isVisible.value) return;
  isVisible.value = true;
  // 初始角
  rotX.value += 0;
  await nextTick();
  await waitFrame();
  // 目标角：整圈(4~7) + 刻度对齐 + 轻微抖动
  const spins = 360 * (4 + Math.floor(Math.random() * 4)); // 4~7 圈
  const snapIndex = Math.floor(Math.random() * POSTERS_PER_ROW);
  const snapAngle = snapIndex * STEP_DEG;
  const jitter = (Math.random() * 14 - 7) | 0; // -7~7 度
  rotX.value += spins + snapAngle + jitter;
  // 动画完隐藏
  window.setTimeout(() => {
    isVisible.value = false;
  }, DURATION_MS);
};
defineExpose({ roll });
</script>
<style scoped>
/* 调试按钮默认隐藏（父组件用 ref 调用 roll()） */
.roll-button { display: none; }
/* 舞台：透明覆盖，屏幕正中；不挡交互；默认字体大小 16px */
.p6c49-stage {
  --window-h: 54px;          /* 可见窗口高度（与 poster 高一致） */
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;       /* 水平+垂直居中 */
  pointer-events: none;
  z-index: 9;
  perspective: 800px;
  -webkit-perspective: 800px;
  font-size: 16px;           /* ★ 默认字体大小 */
  line-height: 1.2;
}
/* 外容器尺寸，可按需调整 */
.p6c49-rotate {
  width: 500px;
  height: 200px;
  position: relative;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
}
/* 新增：包裹层专门负责把转轴“位移居中” */
.p6c49-ring-wrap {
  position: absolute;
  left: 50%;
  top: 90%;
  transform: translate(-50%,-50%);
  -webkit-transform: translate(-50%,-50%);
  width: 400px;   /* 与 ring 宽度一致 */
  height: var(--window-h);
  pointer-events: none;
}
/* 单列转轮（只负责 rotateX，不承担位移） */
.p6c49-ring {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
  will-change: transform;
}
/* 文字卡片 */
.p6c49-poster {
  /* background-color: #40e0d0; */
  position: absolute;
  width: 100%;
  height: var(--window-h);
  color: #fff;
  font-weight: normal;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 0 18px rgba(0,0,0,0.0),
    inset 0 0 0 1px rgba(255,255,255,0.0);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.p6c49-poster p {
  margin: 0;
  text-align: center;
  font-size: inherit;  /* 继承 16px */
  line-height: inherit;
}
/* 遮罩：严格围绕中心线形成窗口（不挡交互） */
.slot-mask {
  position: absolute;
  left: 0;
  right: 0;
  pointer-events: none;
}
/* 顶部遮罩：覆盖中心以上（保留窗口高度的一半） */
.slot-mask-top {
  top: 0;
  bottom: calc(50% + (var(--window-h) / 2));
  /* 渐隐可按需开启  */
  background: linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 100%);
}
/* 底部遮罩：覆盖中心以下 */
.slot-mask-bottom {
  top: calc(50% + (var(--window-h) / 2));
  bottom: 0;
  /* 渐隐可按需开启  */
  background: linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 100%);
}
/* 去除位移，保持正中 */
.p6c49-rotate { transform: none; -webkit-transform: none; }
</style>
