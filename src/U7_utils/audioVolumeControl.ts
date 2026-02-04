// src/U7_utils/audioVolumeControl.ts

let musicFadeInterval: any = null;

function cancelMusicFade() {
  if (musicFadeInterval) {
    clearInterval(musicFadeInterval);
    musicFadeInterval = null;
  }
}

export function fadeIn(player: HTMLAudioElement, duration: number) {
  cancelMusicFade();
  player.volume = 0;
  const steps = 50;
  const stepTime = duration / steps;
  const volumeStep = 1.0 / steps;

  musicFadeInterval = setInterval(() => {
    const newVolume = player.volume + volumeStep;
    if (newVolume < 1.0) {
      player.volume = newVolume;
    } else {
      player.volume = 1;
      cancelMusicFade();
    }
  }, stepTime);
}

export function fadeOut(player: HTMLAudioElement, duration: number, onComplete?: () => void) {
  cancelMusicFade();
  const initialVolume = player.volume;
  if (initialVolume === 0) {
    player.pause();
    if (onComplete) onComplete();
    return;
  }

  const steps = 50;
  const stepTime = duration / steps;
  const volumeStep = initialVolume / steps;

  musicFadeInterval = setInterval(() => {
    const newVolume = player.volume - volumeStep;
    if (newVolume > 0) {
      player.volume = newVolume;
    } else {
      player.volume = 0;
      player.pause();
      cancelMusicFade();
      if (onComplete) onComplete(); // ✨ KEY CHANGE: Call the callback when fade is finished.
    }
  }, stepTime);
}