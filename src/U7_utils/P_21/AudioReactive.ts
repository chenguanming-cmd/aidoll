// src/U7_utils/P_21/AudioReactive.ts

/**
 * M01 音频分析核心
 * 职责：连接 AudioContext，实时提取低频能量（Bass）用于驱动视觉
 */
export class AudioReactive {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private dataArray: Uint8Array | null = null;
  private isInit = false;

  // 平滑因子，防止画面抖动
  private smoothedVol = 0; 

  /**
   * 初始化：绑定到现有的 <audio> 元素
   * 注意：音频文件服务器必须支持 CORS (Access-Control-Allow-Origin: *)
   * @param audioElement 页面上的 audio 标签或对象
   */
  init(audioElement: HTMLAudioElement) {
    if (this.isInit) return;

    try {
      // 1. 创建或复用 AudioContext
      const AudioContext = (window.AudioContext || (window as any).webkitAudioContext);
      this.ctx = new AudioContext();

      // 2. 创建分析器
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 512; // 精度不用太高，512 足够分析节奏
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);

      // 3. 连接源 -> 分析器 -> 扬声器
      // 使用 createMediaElementSource 可以直接利用现有的 BGM 播放器
      this.source = this.ctx.createMediaElementSource(audioElement);
      this.source.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.isInit = true;
      console.log('[M01-Audio] AudioReactive initialized linked to BGM.');
    } catch (e) {
      console.warn('[M01-Audio] Init failed (CORS or Autoplay policy):', e);
    }
  }

  /**
   * 获取当前的低频能量值 (0.0 ~ 1.0)
   * 专为"撕裂/震动"效果调优，侧重低音
   */
  getBassEnergy(): number {
    if (!this.isInit || !this.analyser || !this.dataArray) return 0;

    // 获取频谱数据
    this.analyser.getByteFrequencyData(this.dataArray);

    // 只计算低频部分 (前 1/4)，通常是鼓点和贝斯
    const bassRange = Math.floor(this.dataArray.length / 4);
    let sum = 0;
    for (let i = 0; i < bassRange; i++) {
      sum += this.dataArray[i];
    }

    // 计算平均值并归一化
    const avg = sum / bassRange;
    const rawVal = avg / 255; // 0.0 ~ 1.0

    // 应用指数衰减平滑 (Lerp)，让动作更有弹性
    // 0.2 是响应速度：越大越灵敏，越小越平滑
    this.smoothedVol += (rawVal - this.smoothedVol) * 0.2;

    // 稍微放大一点信号，确保视觉效果明显
    return Math.min(1.0, this.smoothedVol * 1.2);
  }

  // 恢复 Context (处理浏览器自动播放策略限制)
  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }
}

// 单例模式导出
export const audioReactive = new AudioReactive();