<template>
  <div id="P_21_E_17" class="game-element">
    <div class="score-box">
      <!-- 左侧：标签 -->
      <span class="score-label">SCORE</span>
      <!-- 右侧：分值 + 飘字（从这里往右排） -->
      <div class="score-right">
        <span class="score-value">{{ displayScore }}</span>
        <!-- 加分飘字（值右侧出现） -->
        <transition name="score-float">
          <span v-if="floatAddVisible" key="add" class="score-added">
            +{{ lastAdd }} <i class="arrow-up"></i>
          </span>
        </transition>
        <!-- 倍数飘字（连击>1才出现） -->
        <transition name="mult-float">
          <span v-if="floatMultVisible" key="mult" class="score-multiplier">
            x{{ lastMultiplier }}
          </span>
        </transition>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useControl } from './P_21_C_17_control';
const {
  displayScore,
  floatAddVisible, floatMultVisible,
  lastAdd, lastMultiplier,
} = useControl();
</script>
<style scoped>
#P_21_E_17 {
  position: absolute;
  left: 20px;
  top: 700px;
  width: 280px;
  height: 60px;
  z-index: 10;
  pointer-events: none;
  color: #fff;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue",
    Arial, "Noto Sans", "PingFang SC", "Microsoft YaHei", sans-serif;
}
/* 计分底座：一行排布，右侧是一个“分值+飘字”的行容器 */
.score-box {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 100px;
  width: 260px;
  border-radius: 10px;
  padding: 6px 10px;
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  gap: 10px;
}
/* 左侧标签 */
.score-label {
  font-weight: 700;
  font-size: 18px;  color: #FFF;
  letter-spacing: 1px;
  opacity: 0.8;
  flex: 0 0 auto;
}
/* 右半区：分值 + 飘字（水平排） */
.score-right {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: 1 1 auto;
  min-width: 0;
}
/* 分值就靠着标签右边 */
.score-value {
  flex: 0 0 auto;
  font-weight: 800;  color: #FFAFE6;
  font-size: 30px;
  letter-spacing: 1px;
  text-shadow: 0 0 8px rgba(0,0,0,1);
  white-space: nowrap;
}
/* 飘字：加分（跟随在分值右侧） */
.score-added {
  flex: 0 0 auto;
  white-space: nowrap;
  font-weight: 800;
  font-size: 30px;
  line-height: 1;
  color: #755FFB;
  text-shadow: 0 0 10px rgba(0,0,0,1);
  pointer-events: none;
  user-select: none;
  transform: translateY(10px);
}
.arrow-up {
  display: inline-block;  font-weight: 800;
  margin-left: 6px;
  font-size: 70%;
  color: #755FFB;  text-shadow: 0 0 10px rgba(0,0,0,1);
}
/* 飘字：倍数（在加分的右边） */
.score-multiplier {
  flex: 0 0 auto;
  white-space: nowrap;
  font-weight: 900;
  font-size: 35px;
  line-height: 1;
  color: #5FFBCC;
  text-shadow: 0 0 10px rgba(0,0,0,1);
  pointer-events: none;
  user-select: none;
  transform: translateY(10px);
}
/* 进入 / 离开动画：行内元素的上浮消散，不使用 absolute */
.score-float-enter-active {
  animation: scoreOverlayFromBottom 1.2s ease-in-out both;
}
.score-float-leave-active {
  animation: scoreOverlayFade 0.25s ease forwards;
}
.mult-float-enter-active {
  animation: scoreOverlayFromBottomMultiplier 1s ease-in-out both;
}
.mult-float-leave-active {
  animation: scoreOverlayFade 0.25s ease forwards;
}
/* 关键帧：加分（从分值右侧轻微上浮后消失） */
@keyframes scoreOverlayFromBottom {
  0%   { opacity: 0; transform: translateY(10px) scale(0.9); }
  18%  { opacity: 1; transform: translateY(-2px) scale(1.08); }
  40%  { opacity: 1; transform: translateY(0)   scale(1); }
  80%  { opacity: 1; transform: translateY(0)   scale(1); }
  100% { opacity: 0; transform: translateY(-14px) scale(0.96); }
}
/* 关键帧：倍数 */
@keyframes scoreOverlayFromBottomMultiplier {
  0%   { opacity: 0; transform: translateY(10px) scale(0.9); }
  30%  { opacity: 1; transform: translateY(-2px) scale(1.1); }
  60%  { opacity: 1; transform: translateY(0)   scale(1); }
  100% { opacity: 0; transform: translateY(-12px) scale(0.96); }
}
@keyframes scoreOverlayFade {
  to { opacity: 0; transform: translateY(-8px); }
}
</style>
