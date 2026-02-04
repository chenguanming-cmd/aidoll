<template>
  <!-- 半透明遮罩 -->
  <transition name="fade">
    <div v-if="visible" class="final-overlay">
      <div class="backdrop-noise"></div>
      <!-- 弹窗主体 -->
      <transition name="pop">
        <div class="score-container" v-if="visible">
          <h1 class="title">FINAL</h1>
          <div class="final-score">{{ finalScore }}</div>
          <div class="result">TOTAL SCORE</div>
          <button class="btn-primary" @click="close">
            Continue
          </button>
        </div>
      </transition>
    </div>
  </transition>
</template>
<script lang="ts" setup>
import { useControl } from './P_21_C_21_control';
const { visible, finalScore, close } = useControl();
</script>
<style scoped>
/* 遮罩层 */
.final-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  background: radial-gradient(1200px 1200px at 20% -10%, rgba(81,237,200,0.15), transparent 60%) ,
              rgba(0,0,0,0.35);
  backdrop-filter: blur(2px);
}
/* 轻微噪点，呼应给定参考样式 */
.backdrop-noise {
  position: absolute;
  inset: 0;
  background-image: url('https://greghub.github.io/coloron/public/svg/noise.png');
  opacity: 0.12;
  pointer-events: none;
}
/* 弹窗容器（参考给定 stop-game .score-container 的风格） */
.score-container {
  position: relative;
  width: 300px;
  max-width: 82vw;
  border-radius: 32px;
  background: #4C4660;
  text-align: center;
  padding: 28px 20px 24px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.45), inset 0 0 0 2px rgba(255,255,255,0.1);
}
.title {
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 6px 0;
  font-size: 42px;
  line-height: 1.1;
}
.final-score {
  color: #FFAFE6;
  font-weight: 900;
  font-size: 110px;
  line-height: 1;
  letter-spacing: -4px;
  text-shadow: 0 0 24px rgba(255,175,230,0.35);
  margin: 8px 0 2px;
}
.result {
  color: #FB5FCA;
  text-transform: uppercase;
  font-weight: 800;
  font-size: 22px;
  letter-spacing: 0.06em;
  margin-bottom: 18px;
}
.btn-primary {
  appearance: none;
  border: 2px solid #fff;
  background: #FB5FCA;
  color: #fff;
  font-weight: 900;
  font-size: 20px;
  letter-spacing: 0.02em;
  border-radius: 22px;
  padding: 10px 26px;
  cursor: pointer;
  transition: transform .08s ease, box-shadow .2s ease, opacity .2s ease;
  box-shadow: 0 6px 18px rgba(255,69,113,0.35);
}
.btn-primary:active { transform: translateY(1px) scale(0.99); }
/* 进入/离开动画 */
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.pop-enter-active {
  animation: popIn .6s cubic-bezier(.2, .9, .2, 1.2) both;
}
.pop-leave-active {
  animation: popOut .18s ease both;
}
@keyframes popIn {
  0%   { opacity: 0; transform: scale(.85); }
  50%  { opacity: 1; transform: scale(1.03); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes popOut {
  to { opacity: 0; transform: scale(.95); }
}
@media (max-height: 480px) {
  .score-container { transform: scale(.86); }
  .final-score { font-size: 96px; }
}
</style>
