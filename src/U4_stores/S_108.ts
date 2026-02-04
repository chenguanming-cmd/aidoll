/**
 * U4_stores/S_108.ts
 * Aggregate Store: ClickReveal Game Flow Management
 * 【UPDATED】Only advance mask on Perfect/Good; auto-start video when domain moves to TRANSITION_TO_VIDEO.
 */
import { defineStore } from 'pinia';
import { gameMachine } from './S_108/D3_GameMachine_instance';
import type {
  GameState,
  StageItem,
  Beat,
  Beatmap,
  MaskState,
  PlayerPerformance,
  VFXState,
} from '@/U9_domain/D3_game_types';
import type { SequenceStartedPayload } from '@/U9_domain/D3_game_types';
import { computed, ref } from 'vue';
import { RhythmInputDC, type M04Output } from '@/U9_domain/DC/RhythmInputDC';

export const useGameStore = defineStore('S_108_GameAggregate', () => {
  // 1. State
  const phase = ref<GameState['phase']>('LOADING');
  const sequence = ref<StageItem[]>([]);
  const imagePath = ref<string | null>(null);
  const videoPath = ref<string | null>(null);
  const upcomingBeats = ref<Beat[]>([]);
  const beatmap = ref<Beatmap | null>(null);
  const mask = ref<MaskState | null>(null);
  const performance = ref<PlayerPerformance>({
    score: 0,
    combo: 0,
    maxCombo: 0,
    lastJudgement: null,
    judgementCounts: { Perfect: 0, Good: 0, Miss: 0 },
  });
  const vfx = ref<VFXState>({ ...gameMachine.getState().vfx });
  const timelineCurrentTime = ref<number>(0);
  const isBlurActive = ref(false);

  // 2. Sync helper
  function syncStateFromGameMachine() {
    const machineState = gameMachine.getState();
    const currentItem =
      machineState.resources.sequence[machineState.playback.itemIndex] || null;

    phase.value = machineState.phase;
    sequence.value = machineState.resources.sequence;
    beatmap.value = machineState.resources.beatmap;
    mask.value = machineState.mask;
    vfx.value = machineState.vfx;

    imagePath.value = currentItem?.imagePath || null;
    videoPath.value = currentItem?.videoPath || null;

    if (machineState.resources.beatmap) {
      const currentTime = timelineCurrentTime.value;
      upcomingBeats.value = machineState.resources.beatmap.hits.filter(
        (beat) => beat.time_ms > currentTime && beat.time_ms < currentTime + 4000,
      );
    } else {
      upcomingBeats.value = [];
    }
  }

  // 3. Actions
  function resetGame() {
    gameMachine.reset();
    isBlurActive.value = false;
    RhythmInputDC.reset();
    performance.value = {
      score: 0,
      combo: 0,
      maxCombo: 0,
      lastJudgement: null,
      judgementCounts: { Perfect: 0, Good: 0, Miss: 0 },
    };
    syncStateFromGameMachine();
  }

  async function startGame(payload: SequenceStartedPayload) {
    gameMachine.dispatch('D3_1_SequenceStarted', payload);
    gameMachine.dispatch('D3_2_ItemPlaybackStarted');
    syncStateFromGameMachine();

    if (payload?.beatmap) {
      if (RhythmInputDC.isSqlOrchestrated()) {
        await RhythmInputDC.dc_m04_initAndStart(payload.beatmap, Date.now(), 'sess_m04');
      } else {
        await RhythmInputDC.initBeatmap(payload.beatmap, Date.now());
        RhythmInputDC.start();
      }
    }
  }

  function applyM04(out: M04Output) {
    performance.value = {
      score: Number(out.score ?? 0) | 0,
      combo: Number(out.combo ?? 0) | 0,
      maxCombo: Number(out.maxCombo ?? 0) | 0,
      lastJudgement:
        out.judge === 'PERFECT'
          ? 'Perfect'
          : out.judge === 'GOOD'
            ? 'Good'
            : out.judge === 'MISS'
              ? 'Miss'
              : null,
      judgementCounts: {
        Perfect: Number(out.perfectCount ?? 0) | 0,
        Good: Number(out.goodCount ?? 0) | 0,
        Miss: Number(out.missCount ?? 0) | 0,
      },
    };
  }

  RhythmInputDC.setM04OutputSink((out) => {
    applyM04(out);
  });

  /**
   * 【保留但不再用于推进遮罩】
   * 旧逻辑：点击就推进遮罩 -> 会导致“点一下就加圈”
   * 新逻辑：推进遮罩只在 handleBeatAction 的 Perfect/Good 分支。
   */
  function handleMainClick() {
    // no-op for mask advancing; keep for其他 UI（如点击特效）兼容
    // 如确需保留点击推进，可在此受控调用 D3_3_MaskProgressAdvanced（默认不要）
  }

  /**
   * 【核心改动】一次节拍输入：
   * 1) 先做 Domain 判定（D3_4_BeatJudged）
   * 2) 若结果为 Perfect/Good -> 再推进遮罩（D3_3_MaskProgressAdvanced）
   * 3) 若 Domain 切到 TRANSITION_TO_VIDEO -> 自动开始视频阶段
   */
  async function handleBeatAction() {
    if (phase.value !== 'IMAGE_STAGE') return;

    if (RhythmInputDC.isSqlOrchestrated()) {
      const out = await RhythmInputDC.dc_m04_hit(timelineCurrentTime.value, 'sess_m04');
      if (out) {
        applyM04(out);
        void RhythmInputDC.submitIfEnded(out);
      }
    } else {
      const out = RhythmInputDC.hit(timelineCurrentTime.value);
      if (out) {
        applyM04(out);
        void RhythmInputDC.submitIfEnded(out);
      }
    }

    const last = performance.value.lastJudgement;

    if (last === 'Perfect' || last === 'Good') {
      // 仅在 Perfect/Good 时推进遮罩（新增可视圈，clearedCount++，并可能转移阶段）
      gameMachine.dispatch('D3_3_MaskProgressAdvanced');
    }

    // 可能在推进后进入切视频阶段
    const afterAdvance = gameMachine.getState();
    if (afterAdvance.phase === 'TRANSITION_TO_VIDEO') {
      startVideoPlayback();
    }

    // 最终同步
    syncStateFromGameMachine();
  }

  function updateMusicTime(newTime_ms: number, opts?: { sync?: boolean }) {
    timelineCurrentTime.value = newTime_ms;
    const out = RhythmInputDC.tick(newTime_ms);
    if (out) {
      applyM04(out);
      void RhythmInputDC.submitIfEnded(out);
    }
    if (opts?.sync !== false) syncStateFromGameMachine();
  }

  function startVideoPlayback() {
    gameMachine.dispatch('D3_6_VideoPlaybackStarted');
    syncStateFromGameMachine();
  }

  function handleVideoCompleted() {
    gameMachine.dispatch('D3_7_VideoPlaybackCompleted');
    const machineState = gameMachine.getState();
    const isSequenceDone =
      machineState.playback.itemIndex >= machineState.resources.sequence.length;
    if (isSequenceDone) {
      gameMachine.dispatch('D3_8_SequenceCompleted');
    } else {
      gameMachine.dispatch('D3_2_ItemPlaybackStarted');
    }
    syncStateFromGameMachine();
  }

  // 4. Getters
  const transformStyle = computed(() => {
    const rotationDeg = (vfx.value as any).rotationDeg ?? 0;
    const breathScale = vfx.value.breathScale ?? 1;
    const tx = vfx.value.vibrationOffsetX ?? 0;
    const ty = vfx.value.vibrationOffsetY ?? 0;

    return {
      transform: `translate(${tx}px, ${ty}px) rotate(${rotationDeg}deg) scale(${breathScale})`,
      transformOrigin: 'center center',
    };
  });

  return {
    // State
    phase,
    sequence,
    imagePath,
    videoPath,
    upcomingBeats,
    beatmap,
    mask,
    performance,
    vfx,
    timelineCurrentTime,
    isBlurActive,
    // Getters
    transformStyle,
    // Actions
    resetGame,
    startGame,
    handleMainClick,      // 保留但不再用于加圈
    handleBeatAction,     // ✅ 现在这里做“判定→（成功才）加圈→可能切视频”
    updateMusicTime,
    startVideoPlayback,
    handleVideoCompleted,
  };
});
