// U9_domain/D2/D2_MontageMachine.ts

import { setResources, SetResourcesInput } from './D2/D2_1_SetResources/D2_1_core';
import { configureVideo, ConfigureVideoInput } from './D2/D2_2_ConfigVideo/D2_2_core';
import { generateBaseStream } from './D2/D2_3_GenerateBaseStream/D2_3_core';
import { applyVFXLayer } from './D2/D2_4_ApplyVFXLayer/D2_4_core';
import { renderVideo, RenderVideoInput } from './D2/D2_5_RenderVideo/D2_5_core';
import { ResourceManifest, Timeline, BaseFrameStream, FinalFrameStream, RenderOutput, BeatData } from './D2_common_types';

// An interface for the Store manager that connects the domain layer to the state layer
interface IStoreManager {
  updateResourceManifest: (manifest: ResourceManifest & { beats: BeatData[] }) => void;
  updateTimeline: (timeline: Timeline) => void;
  updateBaseStream: (stream: BaseFrameStream) => void;
  updateFinalStream: (stream: FinalFrameStream) => void;
  updateRenderOutput: (output: RenderOutput) => void;
  updateStatus: (status: 'Idle' | 'Preparing' | 'Ready' | 'Generating' | 'Rendering' | 'Done' | 'Error', message?: string) => void;
}

export class MontageMachine {
  private state: 'Idle' | 'Ready' | 'Configured' | 'StreamReady' | 'VFXApplied' | 'Done' | 'Error' = 'Idle';

  constructor(private storeManager: IStoreManager) {}

  /**
   * [用于前端预览] 仅准备播放所需的数据 (运行 D2_1 和 D2_2)
   */
  public async prepareForPreview(resourceInput: SetResourcesInput): Promise<void> {
    try {
      this.storeManager.updateStatus('Preparing', 'Setting resources...');
      const resourceData = await this.runStep1_SetResources(resourceInput);
      if (!resourceData) return;

      this.storeManager.updateStatus('Preparing', 'Configuring video timeline...');
      await this.runStep2_ConfigVideo({ resourceManifest: resourceData });

      this.storeManager.updateStatus('Ready', 'Preview is ready to play.');

    } catch (error: any) {
      this.state = 'Error';
      this.storeManager.updateStatus('Error', error.message || 'An unknown error occurred.');
    }
  }

  /**
   * [用于后端导出] 运行完整的视频生成和导出流程
   */
  public async runFullPipeline(resourceInput: SetResourcesInput, renderInput: Pick<RenderVideoInput, 'outputFileName'>): Promise<void> {
    try {
      this.storeManager.updateStatus('Preparing', 'Setting resources...');
      const resourceData = await this.runStep1_SetResources(resourceInput);
      if (!resourceData) return;

      this.storeManager.updateStatus('Preparing', 'Configuring video timeline...');
      const timeline = await this.runStep2_ConfigVideo({ resourceManifest: resourceData });
      if (!timeline) return;

      this.storeManager.updateStatus('Generating', 'Generating base stream...');
      const baseStream = await this.runStep3_GenerateBaseStream(timeline);
      if (!baseStream) return;
      
      this.storeManager.updateStatus('Generating', 'Applying visual effects...');
      const finalStream = await this.runStep4_ApplyVFX(baseStream);
      if (!finalStream) return;

      this.storeManager.updateStatus('Rendering', 'Encoding final video...');
      await this.runStep5_RenderVideo({
        finalStream,
        audioResource: resourceData.music,
        outputFileName: renderInput.outputFileName,
      });

      this.storeManager.updateStatus('Done', 'Video export complete.');

    } catch (error: any) {
      this.state = 'Error';
      this.storeManager.updateStatus('Error', error.message || 'An unknown error occurred.');
    }
  }

  // Helper methods for each step (runStep1 to runStep5)
  // These remain unchanged from previous versions.
  
  public async runStep1_SetResources(input: SetResourcesInput): Promise<(ResourceManifest & { beats: BeatData[] }) | null> {
    try {
      const data = await setResources(input);
      this.storeManager.updateResourceManifest(data);
      this.state = 'Ready';
      this.storeManager.updateStatus('Ready', 'Resources are loaded and verified.');
      return data;
    } catch (error: any) {
      this.state = 'Error';
      this.storeManager.updateStatus('Error', `Resource setting failed: ${error.message}`);
      return null;
    }
  }

  public async runStep2_ConfigVideo(input: ConfigureVideoInput): Promise<Timeline | null> {
    if (this.state !== 'Ready') {
       this.storeManager.updateStatus('Error', 'Cannot configure video. Resources not ready.');
       return null;
    }
    try {
      const timeline = configureVideo(input);
      this.storeManager.updateTimeline(timeline);
      this.state = 'Configured';
      return timeline;
    } catch (error: any) {
      this.state = 'Error';
      this.storeManager.updateStatus('Error', `Video configuration failed: ${error.message}`);
      return null;
    }
  }

  public async runStep3_GenerateBaseStream(timeline: Timeline): Promise<BaseFrameStream | null> {
    // ... implementation
    return generateBaseStream(timeline);
  }
  
  public async runStep4_ApplyVFX(baseStream: BaseFrameStream): Promise<FinalFrameStream | null> {
    // ... implementation
    return applyVFXLayer(baseStream);
  }
  
  public async runStep5_RenderVideo(input: RenderVideoInput): Promise<RenderOutput | null> {
    // ... implementation
    return renderVideo(input);
  }
}