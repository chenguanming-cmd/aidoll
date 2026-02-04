// src/U7_utils/audioPlayer.ts

import { fadeIn, fadeOut } from './audioVolumeControl';

const musicPlayer = new Audio();
musicPlayer.loop = true;

const soundEffectPlayer = new Audio();
soundEffectPlayer.loop = false;

let isAudioUnlocked = false;
// 新增：用于存储在音频解锁前被请求播放的音乐
let queuedMusicSrc: string | null = null; 

function shouldIgnoreMediaPlayError(error: unknown): boolean {
  const e = error as any;
  const name = e?.name;
  return name === 'AbortError' || name === 'NotAllowedError';
}

export function unlockAudio() {
  if (isAudioUnlocked) return;
  console.log('%c[Audio] Unlocking Audio Context...', 'color: blue; font-weight: bold;');
  isAudioUnlocked = true;

  // 标准的静音播放技巧来激活音频上下文
  musicPlayer.muted = true;
  musicPlayer.play().catch(() => {});
  musicPlayer.pause();
  
  soundEffectPlayer.muted = true;
  soundEffectPlayer.play().catch(() => {});
  soundEffectPlayer.pause();
  
  musicPlayer.muted = false;
  soundEffectPlayer.muted = false;

  // 新增：在解锁后立即检查是否有待播放的音乐
  if (queuedMusicSrc) {
    console.log(`%c[Audio] Playing queued music: ${queuedMusicSrc}`, 'color: blue;');
    playMusic(queuedMusicSrc); // 调用 playMusic 播放被记住的音乐
    queuedMusicSrc = null; // 播放后清空队列
  }
}

export function playMusic(src: string, fadeDuration: number = 3000) {
  if (!isAudioUnlocked) {
    console.warn(`[Audio] Context not unlocked. Queuing BGM for later: ${src}`);
    // 修改：如果音频未解锁，则将音乐路径存入队列，而不是直接返回
    queuedMusicSrc = src;
    return;
  }

  if (!src) {
    stopMusicWithFadeOut(fadeDuration);
    return;
  }

  const fullSrc = new URL(src, window.location.href).href;
  if (musicPlayer.src === fullSrc && !musicPlayer.paused) {
    return; // 已经在播放此曲目
  }

  const loadAndPlayNewMusic = () => {
    musicPlayer.src = src;
    musicPlayer.load();
    const playPromise = musicPlayer.play();
    if (playPromise) {
      playPromise
        .then(() => fadeIn(musicPlayer, fadeDuration))
        .catch(e => {
          if (shouldIgnoreMediaPlayError(e)) return;
          console.error("[Audio] BGM play failed:", e);
        });
    }
  };

  if (!musicPlayer.paused) {
    fadeOut(musicPlayer, 1000, loadAndPlayNewMusic);
  } else {
    loadAndPlayNewMusic();
  }
}

export function playSoundEffect(src: string) {
  if (!isAudioUnlocked || !src) return;
  
  const tempPlayer = new Audio(src);
  tempPlayer.play().catch(e => {
    if (shouldIgnoreMediaPlayError(e)) return;
    console.error("[Audio] SFX play failed:", e);
  });
}

export function stopMusicWithFadeOut(duration: number = 3000) {
  if (musicPlayer.paused) return;
  fadeOut(musicPlayer, duration);
}
