// U9_domain/D2/D2_common_types.ts

/** 音乐资源 */
export interface MusicResource {
  id: string; // e.g., '0001_part_1'
  path: string; // e.g., 'D:/.../0001_part_1.wav'
  duration: number; // in seconds
  bpm: number;
}

/** 图片资源 */
export interface ImageResource {
  libraryId: 'P01' | 'P02' | 'P03'; // 库ID
  roleId: string; // 角色ID, e.g., 'R03'
  imageId: string; // 图片ID, e.g., 'A1403040200'
  path: string; // e.g., 'D:/.../A1403040200.png'
}

/** 经过验证和组织的资源清单 */
export interface ResourceManifest {
  music: MusicResource;
  images: {
    P01: ImageResource[];
    P02: ImageResource[];
    P03: ImageResource[];
  };
}

/** 音乐卡点数据 */
export interface BeatData {
  timestamp: number; // 卡点时间码(s)
  interval: number; // 与上一个卡点间隔(s)
}

/** 动画配置 */
export interface AnimationConfig {
  id: string; // e.g., 'M0004'
  duration: number; // in seconds
}

/** 视觉特效（VFX）配置 */
export interface VFXConfig {
  type: 'Gaussian' | 'FilmGrain' | 'ColorGrade';
  intensity?: number; // 强度, 0-1
}

/** 时间线上的事件 */
export type TimelineEvent = {
  startTime: number; // 事件开始时间
  endTime: number; // 事件结束时间
  layer: 'P01' | 'P02' | 'P03'; // 作用图层
  image: ImageResource;
} & (
  {
    type: 'Enter';
    animation: AnimationConfig;
    vfx?: VFXConfig; // 入场时可能伴随的特效
  } | {
    type: 'Dynamic';
    animation: AnimationConfig;
  } | {
    type: 'Exit';
    animation: AnimationConfig;
  }
);

/** 完整的时间线编排 */
export type Timeline = TimelineEvent[];

/** 基础视频帧流的抽象表示 */
export interface BaseFrameStream {
  // 代表一个虚拟的、未应用顶层VFX的视频流
  // 在实际实现中，这可能是一个Canvas上下文、WebGL纹理序列或内存中的帧缓冲区
  streamId: string;
  duration: number;
  fps: number;
  timeline: Timeline;
}

/** 包含VFX的最终视频帧流 */
export interface FinalFrameStream extends BaseFrameStream {
  vfxApplied: VFXConfig[];
}

/** 最终渲染输出的元数据 */
export interface RenderOutput {
  filePath: string;
  fileSize: number; // in bytes
  duration: number; // in seconds
  bitrate: number; // in kbps
  usedImages: ImageResource[];
  musicId: string;
}