import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  watch,
  type CSSProperties,
} from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/U4_stores/S_108';
import { eventBus, bindDefaultEventPolicies } from '@/U7_utils/eventBus';
import type { Beat } from '@/U9_domain/D3_game_types';
import type { NoteState } from '../P_21_C_10/P_21_C_10_inside_Obj';
import { gameBeatmap, gameSequence } from './P_21_C_6_U6_assets';
import { P21Config } from '@/U8_config/P_21.js';
import { startTransition01 } from '@/U7_utils/P_21/Transition01';

const CFG = {
  HIT_P: 50,
  HIT_G: 100,
  HIT_MISS: 150,
  HITS_TO_REVEAL_IMAGE: 3,
  JUDGE_MS: 400,
  NOTE_TRAVEL_MS: 3000,
  NOTE_START_X: -30,
  NOTE_ARRIVE_X: 327,
  VIEW_W: 440,
  VIEW_H: 956,
};

type JudgeResult = 'perfect' | 'good' | 'miss' | null;

type ObserverCmdMessage = {
  __aidoll_observer_cmd__?: boolean;
  action?: string;
  payload?: any;
};

function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex < 0) return null;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  return params.get(key);
}

function isEmbeddedMode(): boolean {
  return getQueryParam('embed') === '1';
}

export function useP21C6Control() {
  const gameStore = useGameStore();
  const {
    phase,
    performance,
    videoPath,
    imagePath,
    beatmap,
    sequence,
    timelineCurrentTime,
    isBlurActive,
    mask,
    vfx,
  } = storeToRefs(gameStore);

  const {
    resetGame,
    startGame,
    handleBeatAction,
    handleMainClick,
    updateMusicTime,
    handleVideoCompleted,
  } = gameStore;

  const videoRef = ref<HTMLVideoElement | null>(null);
  const overlayTextRef = ref<HTMLElement | null>(null);

  let audio: HTMLAudioElement | null = null;
  let rafId = 0;
  let gameStartTs = 0;
  let timeDriver: 'audio' | 'clock' = 'clock';

  let ac: AudioContext | null = null;
  let an: AnalyserNode | null = null;
  let srcNode: MediaElementAudioSourceNode | null = null;
  let pcm: Float32Array | null = null;

  const noteStates = reactive<Record<number, NoteState>>({});
  const noteStyles = reactive<Record<string, CSSProperties>>({});
  const isFlashing = ref(false);
  const isRippling = ref(false);
  const videoBreathScale = ref(1);

  const isStarting = ref(false);
  const isPressing = ref(false);

  let successHits = 0;
  let combo = 0;

  const judgeResult = ref<JudgeResult>(null);
  let judgeTimer: number | null = null;

  const isGameRunning = computed(() => phase.value === 'IMAGE_STAGE');
  const showOverlay = computed(() => phase.value === 'LOADING' || phase.value === 'COMPLETED');
  const overlayText = computed(() =>
    phase.value === 'COMPLETED' ? `Game Over! Score: ${performance.value.score}` : 'Aidoll Club',
  );

  const visibleNotes = computed(() => {
    const t = timelineCurrentTime.value;
    return (beatmap.value?.hits || [])
      .filter((b) => {
        const s = b.time_ms - CFG.NOTE_TRAVEL_MS;
        const st = noteStates[b.time_ms] || 'active';
        const e = b.time_ms + (st === 'missed' ? 1000 : 500);
        if (st === 'success') return true;
        return t >= s && t < e;
      })
      .map((b) => ({
        id: b.time_ms,
        state: (noteStates[b.time_ms] || 'active') as NoteState,
      }));
  });

  const isActive = computed(() => {
    const t = timelineCurrentTime.value;
    const hits = beatmap.value?.hits || [];
    if (!hits.length) return false;
    let near = Infinity;
    for (const b of hits) near = Math.min(near, Math.abs(b.time_ms - t));
    return near <= CFG.HIT_G * 1.5;
  });

  const isImageRevealed = computed(() => (mask.value?.clearedCount ?? 0) >= CFG.HITS_TO_REVEAL_IMAGE);

  const deriveVideoFromImage = () => {
    const img = imagePath.value;
    if (!img) return null;
    const item = (sequence.value || []).find((s) => s.imagePath === img);
    return item?.videoPath || null;
  };
  const videoSrc = computed(() => {
    if (phase.value !== 'VIDEO_STAGE') return '';
    return videoPath.value || deriveVideoFromImage() || '';
  });

  /** —— 只绑定一次事件策略（全局防抖/合并/节流） —— */
  function ensureBindEventPoliciesOnce() {
    const g = globalThis as any;
    if (!g.__P21_EVENT_POLICIES_BOUND__) {
      try { bindDefaultEventPolicies(); } catch {}
      g.__P21_EVENT_POLICIES_BOUND__ = true;
    }
  }

  /** —— 清除动画/视觉类待派发事件，避免阶段切换残留 —— */
  function clearTransientEventPendings() {
    try {
      eventBus.clearPending('screenShake');
      eventBus.clearPending('pinkRingPulse');
      eventBus.clearPending('updateProgress');
      eventBus.clearPending('audioLevel');
      // 可按需加入其它类型，比如 'scoreAdd' 等
    } catch {}
  }

  let autoTestRunning = false;
  async function runObserverAutoTest() {
    if (autoTestRunning) return;
    autoTestRunning = true;
    try {
      try { localStorage.setItem('dc_m04_sql', '1'); } catch {}
      clearTransientEventPendings();
      resetGame();
      await nextTick();
      await startGame({ beatmap: gameBeatmap, sequence: gameSequence });

      const beats = (gameBeatmap?.hits || []).slice(0, 5);
      for (let i = 0; i < beats.length; i += 1) {
        updateMusicTime(beats[i].time_ms);
        handleHit();
      }

      const lastBeat = beats.length ? beats[beats.length - 1].time_ms : 0;
      const endMs = Math.max(Number(gameBeatmap?.length_ms ?? 1) | 0, (Number(lastBeat ?? 0) | 0) + 20) + 1;
      updateMusicTime(endMs);
    } finally {
      autoTestRunning = false;
    }
  }

  function handleObserverCmd(e: MessageEvent) {
    const data = e.data as ObserverCmdMessage;
    if (!data || data.__aidoll_observer_cmd__ !== true) return;
    if (!data.action) return;

    switch (data.action) {
      case 'testRhythmP21M04':
        void runObserverAutoTest();
        break;
      default:
        break;
    }
  }

  onMounted(() => {
    ensureBindEventPoliciesOnce();
    clearTransientEventPendings();
    resetGame();

    if (isEmbeddedMode()) {
      window.addEventListener('message', handleObserverCmd);
    }
  });

  onUnmounted(() => {
    cancelAnimationFrame(rafId);

    if (isEmbeddedMode()) {
      window.removeEventListener('message', handleObserverCmd);
    }

    if (audio) {
      audio.pause();
      audio.src = '';
      audio = null;
    }
    if (srcNode) {
      try { srcNode.disconnect(); } catch {}
      srcNode = null;
    }
    if (an) {
      try { an.disconnect(); } catch {}
      an = null;
    }
    if (ac) {
      try { ac.close(); } catch {}
      ac = null;
    }
    pcm = null;

    if (judgeTimer) {
      window.clearTimeout(judgeTimer);
      judgeTimer = null;
    }

    // 卸载时“消灭”待派发，防止离场后延迟动画落到下个页面
    clearTransientEventPendings();
  });

  watch(showOverlay, async (show) => {
    if (!show) return;
    await nextTick();
    const el = overlayTextRef.value;
    if (!el) return;
    const text = el.textContent ?? '';
    el.textContent = '';
    const frag = document.createDocumentFragment();
    const chars = Array.from(text);
    chars.forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'split-char';
      s.style.display = 'inline-block';
      s.style.opacity = '0';
      s.style.transform = 'translateY(30px) scale(0.95)';
      s.textContent = c;
      s.animate(
        [
          { opacity: 0, transform: 'translateY(30px) scale(0.95)' },
          { opacity: 1, transform: 'translateY(0px) scale(1)' },
        ],
        { duration: 600, delay: i * 45, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      );
      frag.appendChild(s);
    });
    el.appendChild(frag);
  }, { immediate: true });

  function showJudge(result: 'perfect' | 'good' | 'miss') {
    judgeResult.value = result;
    if (judgeTimer) {
      window.clearTimeout(judgeTimer);
      judgeTimer = null;
    }
    judgeTimer = window.setTimeout(() => {
      judgeResult.value = null;
      judgeTimer = null;
    }, CFG.JUDGE_MS);
  }

  function handleHit() {
    if (!isGameRunning.value) return;

    handleBeatAction();

    const last = performance.value.lastJudgement;
    if (last === 'Perfect') {
      showJudge('perfect');
      eventBus.emit('judgeSound', 'perfect');
      markNearestNoteAsHit(CFG.HIT_G);

      successHits++;
      combo++;
      eventBus.emit('hitProgress', { successCount: successHits });
      handleMainClick();
      eventBus.emit('scoreAdd', { delta: 50, combo });
      eventBus.emit('maskPulse');
    } else if (last === 'Good') {
      showJudge('good');
      eventBus.emit('judgeSound', 'good');
      markNearestNoteAsHit(CFG.HIT_G);

      successHits++;
      combo++;
      eventBus.emit('hitProgress', { successCount: successHits });
      handleMainClick();
      eventBus.emit('scoreAdd', { delta: 10, combo });
      eventBus.emit('maskPulse');
    } else {
      showJudge('miss');
      combo = 0;
    }
  }

  function markNearestNoteAsHit(winMs: number) {
    const t = timelineCurrentTime.value;
    let nearest: Beat | null = null;
    let best = Infinity;
    (beatmap.value?.hits || []).forEach((b) => {
      if (noteStates[b.time_ms] === 'active') {
        const d = Math.abs(b.time_ms - t);
        if (d < winMs && d < best) {
          best = d;
          nearest = b;
        }
      }
    });
    if (nearest) noteStates[nearest.time_ms] = 'hit';
  }

  watch(timelineCurrentTime, (newTime) => {
    (beatmap.value?.hits || []).forEach((beat) => {
      if (noteStates[beat.time_ms] === 'active' && newTime > beat.time_ms + CFG.HIT_MISS) {
        noteStates[beat.time_ms] = 'missed';
        showJudge('miss');
        combo = 0;
      }
    });
    const len = beatmap.value?.length_ms || 1;
    eventBus.emit('updateProgress', newTime / len);
  });

  watch(
    phase,
    async (p) => {
      if (p === 'VIDEO_STAGE') {
        // 进入视频阶段前，先“消灭”待派发的抖动/光圈，避免叠加
        eventBus.clearPending('screenShake');
        eventBus.clearPending('pinkRingPulse');

        eventBus.emit('screenShake', { intensity: 16, durationMs: 260, scaleAmp: 0.008 });
        eventBus.emit('pinkRingPulse', { durationMs: 1200, basePx: 200 });

        await nextTick();
        const v = videoRef.value;
        if (v) {
          try { if (typeof v.load === 'function') v.load(); } catch {}
          try { await v.play(); } catch {}
        }
      }
    },
    { immediate: true },
  );

  function onPressStart() {
    if (isStarting.value) return;
    isPressing.value = true;
  }
  function onPressEnd() {
    isPressing.value = false;
  }

  function onOverlayClick() {
    if ((phase.value !== 'LOADING' && phase.value !== 'COMPLETED') || audio || isStarting.value) return;

    isStarting.value = true;

    window.setTimeout(() => {
      // 开始游戏前，重置计数并消灭可能的残留视觉事件
      successHits = 0;
      combo = 0;
      clearTransientEventPendings();
      eventBus.emit('hitProgress', { successCount: successHits });

      void startGame({ beatmap: gameBeatmap, sequence: gameSequence });

      audio = new Audio(beatmap.value?.audioPath ?? '');
      timeDriver = 'clock';

      try {
        ac = new (window.AudioContext || (window as any).webkitAudioContext)();
        an = ac.createAnalyser();
        an.fftSize = 1024;
        srcNode = ac.createMediaElementSource(audio);
        srcNode.connect(an);
        an.connect(ac.destination);
        pcm = new Float32Array(an.fftSize);
      } catch (e) {
        console.warn('[audio] WebAudio not available:', e);
      }

      const startPlayback = () => {
        gameStartTs = Date.now();
        Object.keys(noteStates).forEach((k) => delete noteStates[+k]);
        (beatmap.value?.hits || []).forEach((h) => (noteStates[h.time_ms] = 'active'));
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      };

      audio.addEventListener('canplaythrough', () => {
        audio?.play()
          .then(() => {
            timeDriver = 'audio';
            startPlayback();
            ac?.resume().catch(() => {});
          })
          .catch(() => {
            timeDriver = 'clock';
            startPlayback();
          });
      });
      audio.addEventListener('error', () => {
        timeDriver = 'clock';
        startPlayback();
      });
      audio.load();

      isStarting.value = false;
      isPressing.value = false;
    }, 200);
  }

  function onVideoEnded() {
    isRippling.value = false;

    startTransition01({
      hostSelector: '#p21-transition-layer',
      durationMs: 1400,
      ringCount: 8,
      heartsPerRing: 5,
      bandThickness: 30,
      totalRotateDeg: 360,
      bgColor: '#6E004A',
      ringColor: '#9E367D',
      heartColor: '#FFAFE6',
    }).then(() => {
      isBlurActive.value = false;
      handleVideoCompleted();
      successHits = 0;
      combo = 0;
      eventBus.emit('hitProgress', { successCount: successHits });
      // 结束后也清一次，确保不会把动画“带到”下次局
      clearTransientEventPendings();
    });
  }

  function onVideoMeta() {}
  async function onVideoCanPlay() {
    const v = videoRef.value;
    if (v) {
      try { await v.play(); } catch {}
    }
  }
  function onVideoError(_e: Event) {}

  const noteElCache = new Map<number, HTMLElement>();
  function getNoteEl(id: number) {
    let el = noteElCache.get(id);
    if (!el) {
      el = document.getElementById(`note-${id}`) as HTMLElement | null;
      if (el) noteElCache.set(id, el);
    }
    return el;
  }

  let lastTs = 0;
  let breathT = 0;
  let cineT = 0;
  let audioSampleTick = 0;
  let maskTick = 0;
  let noteTick = 0;

  function loop(ts: number) {
    rafId = requestAnimationFrame(loop);
    if (!lastTs) lastTs = ts;
    const dtMs = ts - lastTs;
    const dt = Math.min(dtMs, 100) / 1000;
    lastTs = ts;

    const nowMs = audio && timeDriver === 'audio' ? audio.currentTime * 1000 : Date.now() - gameStartTs;

    if (phase.value === 'IMAGE_STAGE') {
      updateMusicTime(nowMs);
    }

    audioSampleTick++;
    if (audioSampleTick % 2 === 0 && an && pcm) {
      an.getFloatTimeDomainData(pcm);
      let sum = 0;
      for (let i = 0; i < pcm.length; i++) sum += pcm[i] * pcm[i];
      const rms = Math.sqrt(sum / pcm.length);
      const level = Math.min(1, Math.pow(rms * 3.0, 0.85));
      eventBus.emit('audioLevel', level);
    }
    if (audioSampleTick > 120) audioSampleTick = 0;

    if (phase.value === 'IMAGE_STAGE') {
      maskTick++;
      if (maskTick % 2 === 0 && mask.value?.spots?.length) {
        const speed = P21Config.mask.speed ?? 48;
        const pad = P21Config.mask.padding ?? 8;
        const jitter = P21Config.mask.jitter ?? 0.25;
        const spots = mask.value.spots;
        for (let i = 0; i < spots.length; i++) {
          const s = spots[i] as any;
          const dx = (s.dx ?? (Math.random() * 2 - 1)) + (Math.random() * 2 - 1) * jitter * dt * 60 * 0.02;
          const dy = (s.dy ?? (Math.random() * 2 - 1)) + (Math.random() * 2 - 1) * jitter * dt * 60 * 0.02;
          let cx = s.cx + dx * speed * dt;
          let cy = s.cy + dy * speed * dt;
          const r = s.r ?? 40;
          let ndx = dx, ndy = dy;
          if (cx - r - pad < 0) { cx = r + pad; ndx = Math.abs(dx); }
          if (cx + r + pad > CFG.VIEW_W) { cx = CFG.VIEW_W - r - pad; ndx = -Math.abs(dx); }
          if (cy - r - pad < 0) { cy = r + pad; ndy = Math.abs(dy); }
          if (cy + r - pad > CFG.VIEW_H) { cy = CFG.VIEW_H - r - pad; ndy = -Math.abs(dy); }
          s.cx = cx; s.cy = cy; s.dx = ndx; s.dy = ndy;
        }
      }
      if (isImageRevealed.value) {
        cineT += dt;
        const T = Math.max(P21Config.imageCinemotion.periodMs ?? 3200, 600) / 1000;
        const phase = (cineT % T) * (2 * Math.PI / T);
        const scaleAmp = P21Config.imageCinemotion.scaleAmp ?? 0.04;
        const scale = 1 + (0.5 + 0.5 * Math.sin(phase)) * scaleAmp;
        vfx.value.breathScale = scale;
        vfx.value.vibrationOffsetX = 0;
        vfx.value.vibrationOffsetY = 0;
      } else {
        vfx.value.breathScale = 1;
      }
    } else if (phase.value === 'VIDEO_STAGE') {
      breathT += dt;
      const vb = P21Config.videoBreath;
      const base = vb.base ?? 1;
      const amp = vb.amplitude ?? 0.02;
      const Tms = Math.max(vb.periodMs ?? 2400, 500);
      const T = Tms / 1000;
      const s = base + Math.sin((breathT % T) * (2 * Math.PI / T)) * amp;
      const val = vb.clampMin != null ? Math.max(vb.clampMin, s) : s;
      videoBreathScale.value = val;
    } else {
      vfx.value.breathScale = 1;
      videoBreathScale.value = 1;
    }

    if (phase.value === 'IMAGE_STAGE') {
      const hits = beatmap.value?.hits || [];
      noteTick++;
      const doDom = noteTick % 1 === 0;
      for (let i = 0; i < hits.length; i++) {
        const b = hits[i];
        const st = noteStates[b.time_ms];
        if (st === 'hit' || st === 'success') continue;
        const startT = b.time_ms - CFG.NOTE_TRAVEL_MS;
        const prog = (nowMs - startT) / CFG.NOTE_TRAVEL_MS;
        const x = CFG.NOTE_START_X + (CFG.NOTE_ARRIVE_X - CFG.NOTE_START_X) * prog;
        let size = 10;
        if (st !== 'missed') size = 10 + 20 * Math.min(Math.max(prog, 0), 1);

        if (doDom) {
          const el = getNoteEl(b.time_ms);
          if (el) {
            el.style.transform = `translateX(${x}px)`;
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
          } else {
            noteStyles[b.time_ms] = {
              transform: `translateX(${x}px)`,
              width: `${size}px`,
              height: `${size}px`,
            };
          }
        }
      }
      if (noteTick > 120) noteTick = 0;
    }
  }

  function onPressStartOverlayGuard() {}

  return {
    phase,
    videoRef,
    videoSrc,
    videoBreathScale,
    isFlashing,
    isRippling,
    visibleNotes,
    noteStyles,
    showOverlay,
    overlayText,
    isActive,
    judgeResult,
    overlayTextRef,

    onOverlayClick,
    handleHit,
    onVideoEnded,
    onVideoCanPlay,
    onVideoError,
    onVideoMeta,

    isStarting,
    isPressing,
    onPressStart,
    onPressEnd,
  };
}
