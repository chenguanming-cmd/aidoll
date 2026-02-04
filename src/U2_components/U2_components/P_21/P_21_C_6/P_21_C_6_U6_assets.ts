import type { Beatmap, StageItem } from '@/U9_domain/D3_game_types';

/**
 * 兼容 Vite 5+：用 query/import 代替已废弃的 as: 'url'
 */
const pngs = import.meta.glob('../../../static/ClickReveal/imageandvideo/**/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});
const mp4s = import.meta.glob('../../../static/ClickReveal/imageandvideo/**/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});
const mp3s = import.meta.glob('../../../static/ClickReveal/music/**/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

const asKey = (rel: string) => `../../../static${rel}` as const;

function resolveImage(rel: string): string {
  return (pngs[asKey(rel)] as string) || `/static${rel}`;
}
function resolveVideo(rel: string): string {
  return (mp4s[asKey(rel)] as string) || `/static${rel}`;
}
function resolveMusic(rel: string): string {
  return (mp3s[asKey(rel)] as string) || `/static${rel}`;
}

export const gameSequence: StageItem[] = [
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/1/Level1_6.mp4') },
  // Stage 2
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/2/Level1_6.mp4') },
  // Stage 3
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/3/Level1_6.mp4') },
  // Stage 4
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/4/Level1_6.mp4') },
  // Stage 5
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/5/Level1_6.mp4') },
  // Stage SS/1
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/1/Level1_6.mp4') },
  // Stage SS/2
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/2/Level1_6.mp4') },
  // Stage SS/3
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/3/Level1_6.mp4') },
  // Stage SS/4
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/4/Level1_6.mp4') },
  // Stage SS/5
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_1.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_1.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_2.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_2.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_3.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_3.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/2/Level1_4.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_4.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_5.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_5.mp4') },
  { imagePath: resolveImage('/ClickReveal/imageandvideo/1/Level1_6.png'), videoPath: resolveVideo('/ClickReveal/imageandvideo/SS/5/Level1_6.mp4') },
];

const musicUrl = resolveMusic('/ClickReveal/music/0913TEST02.mp3');
export const gameBeatmap: Beatmap = {
  audioPath: musicUrl,
  bpm: 120,
  // 音频实长约 193.92s，这里给一点余量保证进度条不截断
  length_ms: 196000,
  offset_ms: 0,
  hits: [
    // { time_ms: 128, type: 'normal' }, { time_ms: 725, type: 'normal' }, { time_ms: 1323, type: 'normal' }, { time_ms: 1781, type: 'normal' }, { time_ms: 2240, type: 'normal' }, { time_ms: 2848, type: 'normal' },
    // { time_ms: 3424, type: 'normal' }, { time_ms: 4032, type: 'normal' }, { time_ms: 4629, type: 'normal' }, { time_ms: 5237, type: 'normal' }, { time_ms: 5824, type: 'normal' }, { time_ms: 6581, type: 'normal' },
    { time_ms: 7317, type: 'normal' }, { time_ms: 7925, type: 'normal' }, { time_ms: 8533, type: 'normal' }, { time_ms: 9120, type: 'normal' }, { time_ms: 9728, type: 'normal' }, { time_ms: 10325, type: 'normal' },
    { time_ms: 10923, type: 'normal' }, { time_ms: 11531, type: 'normal' }, { time_ms: 12128, type: 'normal' }, { time_ms: 12725, type: 'normal' }, { time_ms: 13323, type: 'normal' }, { time_ms: 13931, type: 'normal' },
    { time_ms: 14517, type: 'normal' }, { time_ms: 15125, type: 'normal' }, { time_ms: 15723, type: 'normal' }, { time_ms: 16288, type: 'normal' }, { time_ms: 16917, type: 'normal' }, { time_ms: 17525, type: 'normal' },
    { time_ms: 18123, type: 'normal' }, { time_ms: 18720, type: 'normal' }, { time_ms: 19328, type: 'normal' }, { time_ms: 19915, type: 'normal' }, { time_ms: 20523, type: 'normal' }, { time_ms: 21131, type: 'normal' },
    { time_ms: 21728, type: 'normal' }, { time_ms: 22325, type: 'normal' }, { time_ms: 22933, type: 'normal' }, { time_ms: 23531, type: 'normal' }, { time_ms: 24128, type: 'normal' }, { time_ms: 24715, type: 'normal' },
    { time_ms: 25323, type: 'normal' }, { time_ms: 25920, type: 'normal' }, { time_ms: 26464, type: 'normal' }, { time_ms: 26997, type: 'normal' }, { time_ms: 27333, type: 'normal' }, { time_ms: 28352, type: 'normal' },
    { time_ms: 28917, type: 'normal' }, { time_ms: 29419, type: 'normal' }, { time_ms: 30123, type: 'normal' }, { time_ms: 30731, type: 'normal' }, { time_ms: 31228, type: 'normal' }, { time_ms: 31925, type: 'normal' },
    { time_ms: 32523, type: 'normal' }, { time_ms: 33045, type: 'normal' }, { time_ms: 33589, type: 'normal' }, { time_ms: 34144, type: 'normal' }, { time_ms: 34624, type: 'normal' }, { time_ms: 35328, type: 'normal' },
    { time_ms: 35968, type: 'normal' }, { time_ms: 36920, type: 'normal' }, { time_ms: 37528, type: 'normal' }, { time_ms: 38093, type: 'normal' }, { time_ms: 38723, type: 'normal' }, { time_ms: 39231, type: 'normal' },
    { time_ms: 40331, type: 'normal' }, { time_ms: 40992, type: 'normal' }, { time_ms: 41653, type: 'normal' }, { time_ms: 42336, type: 'normal' }, { time_ms: 42976, type: 'normal' }, { time_ms: 43627, type: 'normal' },
    { time_ms: 44224, type: 'normal' }, { time_ms: 44821, type: 'normal' }, { time_ms: 45408, type: 'normal' }, { time_ms: 46027, type: 'normal' }, { time_ms: 46624, type: 'normal' }, { time_ms: 47221, type: 'normal' },
    { time_ms: 47819, type: 'normal' }, { time_ms: 48416, type: 'normal' }, { time_ms: 49013, type: 'normal' }, { time_ms: 49621, type: 'normal' }, { time_ms: 50219, type: 'normal' }, { time_ms: 50827, type: 'normal' },
    { time_ms: 51424, type: 'normal' }, { time_ms: 52021, type: 'normal' }, { time_ms: 52619, type: 'normal' }, { time_ms: 53227, type: 'normal' }, { time_ms: 53824, type: 'normal' }, { time_ms: 54421, type: 'normal' },
    { time_ms: 55040, type: 'normal' }, { time_ms: 55648, type: 'normal' }, { time_ms: 56235, type: 'normal' }, { time_ms: 56776, type: 'normal' }, { time_ms: 57376, type: 'normal' }, { time_ms: 58048, type: 'normal' },
    { time_ms: 58731, type: 'normal' }, { time_ms: 59435, type: 'normal' }, { time_ms: 60011, type: 'normal' }, { time_ms: 60715, type: 'normal' }, { time_ms: 61323, type: 'normal' }, { time_ms: 61920, type: 'normal' },
    { time_ms: 62528, type: 'normal' }, { time_ms: 63125, type: 'normal' }, { time_ms: 63723, type: 'normal' }, { time_ms: 64331, type: 'normal' }, { time_ms: 64928, type: 'normal' }, { time_ms: 65525, type: 'normal' },
    { time_ms: 66123, type: 'normal' }, { time_ms: 66731, type: 'normal' }, { time_ms: 67328, type: 'normal' }, { time_ms: 67915, type: 'normal' }, { time_ms: 68523, type: 'normal' }, { time_ms: 69131, type: 'normal' },
    { time_ms: 69728, type: 'normal' }, { time_ms: 70325, type: 'normal' }, { time_ms: 70923, type: 'normal' }, { time_ms: 71531, type: 'normal' }, { time_ms: 72128, type: 'normal' }, { time_ms: 72715, type: 'normal' },
    { time_ms: 73323, type: 'normal' }, { time_ms: 73931, type: 'normal' }, { time_ms: 74528, type: 'normal' }, { time_ms: 75125, type: 'normal' }, { time_ms: 75723, type: 'normal' }, { time_ms: 76331, type: 'normal' },
    { time_ms: 76949, type: 'normal' }, { time_ms: 77632, type: 'normal' }, { time_ms: 78176, type: 'normal' }, { time_ms: 79328, type: 'normal' }, { time_ms: 79925, type: 'normal' }, { time_ms: 80523, type: 'normal' },
    { time_ms: 81131, type: 'normal' }, { time_ms: 81728, type: 'normal' }, { time_ms: 82315, type: 'normal' }, { time_ms: 82891, type: 'normal' }, { time_ms: 84117, type: 'normal' }, { time_ms: 84725, type: 'normal' },
    { time_ms: 85323, type: 'normal' }, { time_ms: 85920, type: 'normal' }, { time_ms: 86485, type: 'normal' }, { time_ms: 87125, type: 'normal' }, { time_ms: 87712, type: 'normal' }, { time_ms: 88320, type: 'normal' },
    { time_ms: 88917, type: 'normal' }, { time_ms: 89525, type: 'normal' }, { time_ms: 90123, type: 'normal' }, { time_ms: 90720, type: 'normal' }, { time_ms: 91307, type: 'normal' }, { time_ms: 91861, type: 'normal' },
    { time_ms: 92544, type: 'normal' }, { time_ms: 93141, type: 'normal' }, { time_ms: 94272, type: 'normal' }, { time_ms: 94869, type: 'normal' }, { time_ms: 95509, type: 'normal' }, { time_ms: 96117, type: 'normal' },
    { time_ms: 96725, type: 'normal' }, { time_ms: 97323, type: 'normal' }, { time_ms: 97909, type: 'normal' }, { time_ms: 98517, type: 'normal' }, { time_ms: 99125, type: 'normal' }, { time_ms: 99723, type: 'normal' },
    { time_ms: 100309, type: 'normal' }, { time_ms: 100907, type: 'normal' }, { time_ms: 101515, type: 'normal' }, { time_ms: 102123, type: 'normal' }, { time_ms: 102709, type: 'normal' }, { time_ms: 103317, type: 'normal' },
    { time_ms: 103925, type: 'normal' }, { time_ms: 104512, type: 'normal' }, { time_ms: 105109, type: 'normal' }, { time_ms: 105717, type: 'normal' }, { time_ms: 106315, type: 'normal' }, { time_ms: 106923, type: 'normal' },
    { time_ms: 107520, type: 'normal' }, { time_ms: 108117, type: 'normal' }, { time_ms: 108715, type: 'normal' }, { time_ms: 109216, type: 'normal' }, { time_ms: 109739, type: 'normal' }, { time_ms: 110453, type: 'normal' },
    { time_ms: 110987, type: 'normal' }, { time_ms: 111659, type: 'normal' }, { time_ms: 112320, type: 'normal' }, { time_ms: 112928, type: 'normal' }, { time_ms: 113525, type: 'normal' }, { time_ms: 114123, type: 'normal' },
    { time_ms: 114709, type: 'normal' }, { time_ms: 115317, type: 'normal' }, { time_ms: 115925, type: 'normal' }, { time_ms: 116523, type: 'normal' }, { time_ms: 117109, type: 'normal' }, { time_ms: 117717, type: 'normal' },
    { time_ms: 118325, type: 'normal' }, { time_ms: 118923, type: 'normal' }, { time_ms: 119520, type: 'normal' }, { time_ms: 120117, type: 'normal' }, { time_ms: 120725, type: 'normal' }, { time_ms: 121323, type: 'normal' },
    { time_ms: 121920, type: 'normal' }, { time_ms: 122517, type: 'normal' }, { time_ms: 123115, type: 'normal' }, { time_ms: 123723, type: 'normal' }, { time_ms: 124320, type: 'normal' }, { time_ms: 124917, type: 'normal' },
    { time_ms: 125525, type: 'normal' }, { time_ms: 126123, type: 'normal' }, { time_ms: 126720, type: 'normal' }, { time_ms: 127317, type: 'normal' }, { time_ms: 127861, type: 'normal' }, { time_ms: 128363, type: 'normal' },
    { time_ms: 128864, type: 'normal' }, { time_ms: 129557, type: 'normal' }, { time_ms: 130315, type: 'normal' }, { time_ms: 130912, type: 'normal' }, { time_ms: 131413, type: 'normal' }, { time_ms: 131989, type: 'normal' },
    { time_ms: 132565, type: 'normal' }, { time_ms: 133216, type: 'normal' }, { time_ms: 133920, type: 'normal' }, { time_ms: 134507, type: 'normal' }, { time_ms: 135125, type: 'normal' }, { time_ms: 135723, type: 'normal' },
    { time_ms: 136320, type: 'normal' }, { time_ms: 136917, type: 'normal' }, { time_ms: 137525, type: 'normal' }, { time_ms: 138123, type: 'normal' }, { time_ms: 138720, type: 'normal' }, { time_ms: 139328, type: 'normal' },
    { time_ms: 139968, type: 'normal' }, { time_ms: 140523, type: 'normal' }, { time_ms: 141120, type: 'normal' }, { time_ms: 141717, type: 'normal' }, { time_ms: 142325, type: 'normal' }, { time_ms: 143019, type: 'normal' },
    { time_ms: 143541, type: 'normal' }, { time_ms: 144075, type: 'normal' }, { time_ms: 144715, type: 'normal' }, { time_ms: 145323, type: 'normal' }, { time_ms: 145909, type: 'normal' }, { time_ms: 146517, type: 'normal' },
    { time_ms: 147115, type: 'normal' }, { time_ms: 147723, type: 'normal' }, { time_ms: 148309, type: 'normal' }, { time_ms: 148917, type: 'normal' }, { time_ms: 149525, type: 'normal' }, { time_ms: 150123, type: 'normal' },
    { time_ms: 150709, type: 'normal' }, { time_ms: 151296, type: 'normal' }, { time_ms: 151915, type: 'normal' }, { time_ms: 152523, type: 'normal' }, { time_ms: 153120, type: 'normal' }, { time_ms: 153717, type: 'normal' },
    { time_ms: 154325, type: 'normal' }, { time_ms: 154933, type: 'normal' }, { time_ms: 155531, type: 'normal' }, { time_ms: 156117, type: 'normal' }, { time_ms: 156715, type: 'normal' }, { time_ms: 157312, type: 'normal' },
    { time_ms: 157920, type: 'normal' }, { time_ms: 158507, type: 'normal' }, { time_ms: 159104, type: 'normal' }, { time_ms: 159712, type: 'normal' }, { time_ms: 160320, type: 'normal' }, { time_ms: 160928, type: 'normal' },
    { time_ms: 161525, type: 'normal' }, { time_ms: 162112, type: 'normal' }, { time_ms: 162720, type: 'normal' }, { time_ms: 163328, type: 'normal' }, { time_ms: 163925, type: 'normal' }, { time_ms: 164512, type: 'normal' },
    { time_ms: 165120, type: 'normal' }, { time_ms: 165771, type: 'normal' }, { time_ms: 166315, type: 'normal' }, { time_ms: 166923, type: 'normal' }, { time_ms: 167520, type: 'normal' }, { time_ms: 168085, type: 'normal' },
    { time_ms: 168715, type: 'normal' }, { time_ms: 169323, type: 'normal' }, { time_ms: 169920, type: 'normal' }, { time_ms: 170507, type: 'normal' }, { time_ms: 171115, type: 'normal' }, { time_ms: 171712, type: 'normal' },
    { time_ms: 172213, type: 'normal' }, { time_ms: 172811, type: 'normal' }, { time_ms: 173515, type: 'normal' }, { time_ms: 174123, type: 'normal' }, { time_ms: 174709, type: 'normal' }, { time_ms: 175317, type: 'normal' },
    { time_ms: 175915, type: 'normal' }, { time_ms: 176523, type: 'normal' }, { time_ms: 177120, type: 'normal' }, { time_ms: 177717, type: 'normal' }, { time_ms: 178240, type: 'normal' }, { time_ms: 178763, type: 'normal' },
    { time_ms: 179221, type: 'normal' }, { time_ms: 179776, type: 'normal' }, { time_ms: 180459, type: 'normal' }, { time_ms: 181013, type: 'normal' }, { time_ms: 181579, type: 'normal' }, { time_ms: 182059, type: 'normal' },
    { time_ms: 182528, type: 'normal' }, { time_ms: 183125, type: 'normal' }, { time_ms: 183712, type: 'normal' }, { time_ms: 184320, type: 'normal' }, { time_ms: 184917, type: 'normal' }, { time_ms: 185525, type: 'normal' },
    { time_ms: 186112, type: 'normal' }, { time_ms: 186720, type: 'normal' }, { time_ms: 187317, type: 'normal' }, { time_ms: 187915, type: 'normal' }, { time_ms: 188512, type: 'normal' }, { time_ms: 189120, type: 'normal' },
    { time_ms: 189717, type: 'normal' }, { time_ms: 190283, type: 'normal' }, { time_ms: 190837, type: 'normal' }, { time_ms: 191371, type: 'normal' }, { time_ms: 191936, type: 'normal' }, { time_ms: 192491, type: 'normal' },
    { time_ms: 192971, type: 'normal' }, { time_ms: 193408, type: 'normal' }, { time_ms: 193920, type: 'normal' }, { time_ms: 194517, type: 'normal' }, { time_ms: 195115, type: 'normal' }, { time_ms: 195712, type: 'normal' },
    { time_ms: 196309, type: 'normal' }, { time_ms: 196917, type: 'normal' }, { time_ms: 197515, type: 'normal' }, { time_ms: 198112, type: 'normal' }, { time_ms: 198720, type: 'normal' }, { time_ms: 199317, type: 'normal' },
    { time_ms: 199925, type: 'normal' }, { time_ms: 200512, type: 'normal' }, { time_ms: 201120, type: 'normal' }, { time_ms: 201728, type: 'normal' }, { time_ms: 202325, type: 'normal' }, { time_ms: 202923, type: 'normal' },
    { time_ms: 203520, type: 'normal' }, { time_ms: 204117, type: 'normal' }, { time_ms: 204715, type: 'normal' }, { time_ms: 205312, type: 'normal' }, { time_ms: 205920, type: 'normal' }, { time_ms: 206507, type: 'normal' },
    { time_ms: 207115, type: 'normal' }, { time_ms: 207712, type: 'normal' }, { time_ms: 208320, type: 'normal' }, { time_ms: 208917, type: 'normal' }, { time_ms: 209515, type: 'normal' }, { time_ms: 210123, type: 'normal' },
    { time_ms: 210720, type: 'normal' }, { time_ms: 211317, type: 'normal' }, { time_ms: 211904, type: 'normal' }, { time_ms: 212512, type: 'normal' }, { time_ms: 213120, type: 'normal' }, { time_ms: 213717, type: 'normal' },
    { time_ms: 214315, type: 'normal' }, { time_ms: 214923, type: 'normal' }, { time_ms: 215520, type: 'normal' }
  ],
};