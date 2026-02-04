import { defineStore } from 'pinia';
import { StoryMachine } from '@/U9_domain/D1_StoryMachine'; 
import { useS2_1Store } from './S_2_1';
import { useS104_UIStateStore } from './S_104_uiState';
import { useS3_2Store } from './S_3_2'; 
import { appNavigate } from '@/U5_router/U5_router'; 
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';
import { createMeta } from '@/U9_domain/DC/command/PreloadCommand';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
// [Arch Change] 引入 API
import { StoryApi } from '@/U3_api/P_2/A_Story';

interface SelectedOptionEvent {
    eventId: string;
    optionId: string;
    timestamp: number;
}

import { StoryRenderDC } from '@/U9_domain/DC/StoryRenderDC';

export const useS3_1Store = defineStore('S_3_1', {
  state: () => ({
    currentLineId: null as string | null,
    isPlayerActionRequired: false,
    isLoading: false,
    autoPlayTimer: null as number | null, 
    lastSelectedOption: null as SelectedOptionEvent | null,
    processedHooks: new Set<string>(),
    playbackSessionId: 0,
    previewState: { visible: false, data: null as any },
    hookQuestionState: { visible: false, data: null as any, pendingTargetLine: null as string | null },
    
    // [FID_P2_001] 当前预期加载/已加载的资源包 ID
    targetLoadPackId: 'NC_01',
    
    // [FID_P2_002] 目标章节标题
    targetLoadChapterTitle: '' as string,

    // [New State] P_2 专属加载状态管理
    loadingState: {
        progress: 0,            // [FID_P2_004]
        currentDisplayTitle: '', // [FID_P2_005]
        hasError: false,        // [FID_P2_006]
        isProcessing: false     // 内部状态锁
    },

    rewardCounts: {} as Record<string, number>
    ,
    hasTriggeredNextPrefetch: false
  }),

  actions: {
    // ----------------------------------------------------------------
    // P_2 Loading Saga (核心加载逻辑)
    // ----------------------------------------------------------------
    async executeLoadingSequence() {
        if (this.loadingState.isProcessing) return;
        this.loadingState.isProcessing = true;
        this.loadingState.hasError = false;
        this.loadingState.progress = 0;

        const s2Store = useS2_1Store();

        try {
            // 1. 确保基础数据已加载
            await s2Store.initStoryData();

            // 2. 获取该包下的所有章节
            const chapters = await StoryApi.fetchChaptersByPackId(this.targetLoadPackId);
            
            if (chapters.length === 0) {
                console.warn(`[S_3_1] Warning: No chapters found for pack ${this.targetLoadPackId}`);
            }

            console.log(`[S_3_1] Start loading sequence for: ${this.targetLoadChapterTitle || this.targetLoadPackId}`);

            // 3. 执行进度模拟
            const timer = setInterval(() => {
                if (this.loadingState.progress < 100) {
                    this.loadingState.progress += 2; 

                    // 更新副标题
                    if (chapters.length > 0) {
                        const chunk = 100 / chapters.length;
                        const index = Math.min(Math.floor(this.loadingState.progress / chunk), chapters.length - 1);
                        this.loadingState.currentDisplayTitle = (chapters[index] as any).title;
                    } else {
                        this.loadingState.currentDisplayTitle = "Loading Resources...";
                    }

                    if (!this.hasTriggeredNextPrefetch && this.loadingState.progress >= 90) {
                        const getNextPackId = (id: string): string | null => {
                            const seq = ['NC_01','NC_02','NC_03','NC_04','NC_05','NC_06'];
                            const i = seq.indexOf(id);
                            if (i >= 0 && i < seq.length - 1) return seq[i + 1];
                            return null;
                        };
                        const nextId = getNextPackId(this.targetLoadPackId);
                        if (nextId) {
                            try {
                                const ctx = getDefaultContext();
                                const meta = createMeta(60, true, 'S_3_1.progress', 'ls_07_sequence_prefetch');
                                CommandExecutor.execute([{ type: 'LOAD_PACK', packId: nextId, ...meta }]);
                                this.hasTriggeredNextPrefetch = true;
                                console.log(`[S_3_1] 章节进度>90%，触发下一包预载: ${nextId}`);
                            } catch {}
                        }
                    }
                } else {
                    clearInterval(timer);
                    this.finishLoading();
                }
            }, 30); 

        } catch (error) {
            console.error('[S_3_1] Critical Loading Error:', error);
            this.loadingState.hasError = true;
            this.loadingState.currentDisplayTitle = "Load Error.";
            this.loadingState.isProcessing = false;
            
            setTimeout(() => {
                 this.finishLoading();
            }, 2000);
        }
    },

    finishLoading() {
        this.loadingState.isProcessing = false;
        console.log(`[S_3_1] 加载完毕，跳转 P_3`);
        appNavigate('P_3');
    },

    triggerPackageTransition(nextPackId: string, startLineId: string, chapterTitle: string) {
        this.clearAutoPlayTimer();
        this.clearInteractiveStates();

        const uiStateStore = useS104_UIStateStore();
        
        console.log(`[S_3_1] Requesting Pack Transition: ${nextPackId} (${chapterTitle})`);

        this.targetLoadPackId = nextPackId;
        this.targetLoadChapterTitle = chapterTitle;
        
        this.loadingState.progress = 0;
        this.loadingState.isProcessing = false;
        this.hasTriggeredNextPrefetch = false;
        
        uiStateStore.setPageFading(true);

        setTimeout(() => {
            this.currentLineId = startLineId; 
            this.isLoading = false;
            appNavigate('P_2'); 
        }, 1500); 
    },

    // ----------------------------------------------------------------
    // Game Control Actions
    // ----------------------------------------------------------------

    // 修复了此处 duplicate declaration 错误
    startGame(startLineId: string = 'A0100000101') {
      this.playbackSessionId++;
      this.clearAutoPlayTimer();
      this.clearInteractiveStates();

      const dataStore = useS2_1Store(); 
      const uiStateStore = useS104_UIStateStore();

      // 获取目标包 ID
      const nextPackId = dataStore.getPackIdByLineId(startLineId) || 'NC_01';
      
      // 获取当前包 ID (修复了重复声明 let currentPackId 的问题)
      const currentPackId = this.currentLineId ? dataStore.getPackIdByLineId(this.currentLineId) : null;
      
      let nextChapterTitle = 'Loading...';
      const targetChapter = dataStore.chapters
            .slice()
            .sort((a, b) => b.id.length - a.id.length)
            .find(c => startLineId.startsWith(c.id));
      
      if (targetChapter) {
          nextChapterTitle = targetChapter.title;
      }

      // 判断是否需要跳转加载页
      if (!this.currentLineId || currentPackId !== nextPackId) {
          this.triggerPackageTransition(nextPackId, startLineId, nextChapterTitle);
      } else {
          uiStateStore.setPageFading(false);
          this.currentLineId = startLineId; 
          this.isPlayerActionRequired = false; 
          this.advanceStory(startLineId, true, false);
      }
    },

    // ----------------------------------------------------------------
    // Standard Story Logic (Keep Original)
    // ----------------------------------------------------------------

    clearAutoPlayTimer() {
        if (this.autoPlayTimer) {
            clearTimeout(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
    },

    clearInteractiveStates() {
        this.previewState.visible = false;
        this.previewState.data = null;
        this.hookQuestionState.visible = false;
        this.hookQuestionState.data = null;
        this.hookQuestionState.pendingTargetLine = null;
        this.isPlayerActionRequired = false;
        this.lastSelectedOption = null;
        
        const uiStateStore = useS104_UIStateStore();
        uiStateStore.hideAll();
        uiStateStore.resetState(); 
    },

    async advanceStory(targetLineId: string | null, ignorePreview: boolean = false, ignoreHook: boolean = false) {
      const currentSession = this.playbackSessionId;
      this.clearAutoPlayTimer();

      if (!targetLineId) {
        this.isLoading = false;
        return;
      }

      if (this.playbackSessionId !== currentSession) {
          return;
      }

      const dataStore = useS2_1Store();
      const uiStateStore = useS104_UIStateStore();

      const targetCue = dataStore.getCueById(targetLineId);
      if (targetCue && targetCue.shotImage) {
          uiStateStore.updateBackground(targetCue.shotImage);
      }

      // Hook Check
      if (!ignoreHook) {
          const hookData = dataStore.getHookOptionConfig(targetLineId);
          if (hookData && hookData.eventId) {
              if (!this.processedHooks.has(hookData.eventId)) {
                  this.processedHooks.add(hookData.eventId);
                  
                  if ((!hookData.options || hookData.options.length === 0) && hookData.autoResult) {
                      this.hookQuestionState.data = hookData;
                      this.hookQuestionState.pendingTargetLine = targetLineId;
                      this.hookQuestionState.visible = true;
                      uiStateStore.hideAll(); 
                      this.isLoading = false;

                      setTimeout(() => {
                          if (this.playbackSessionId === currentSession) {
                              this.processAutoResult(hookData.autoResult);
                          }
                      }, 2500); 
                      return; 
                  }

                  this.hookQuestionState.data = hookData;
                  this.hookQuestionState.pendingTargetLine = targetLineId;
                  this.hookQuestionState.visible = true;
                  uiStateStore.hideAll();
                  this.isLoading = false;
                  return; 
              }
          }
      }

      // Preview Check
      if (!ignorePreview) {
          const plotQuestion = dataStore.getPlotQuestion(targetLineId);
          if (plotQuestion) {
              this.previewState.data = plotQuestion;
              this.previewState.visible = true;
              uiStateStore.hideAll();
              this.isLoading = false;
              return; 
          }
      }

      this.isLoading = true;
      const cue = targetCue || dataStore.getCueById(targetLineId);

      if (cue) {
        this.currentLineId = targetLineId;
        const nextLineId = await StoryMachine.process(cue);
        
        if (this.playbackSessionId !== currentSession) return;
        
        if (!this.isPlayerActionRequired && nextLineId) {
           this.autoPlayTimer = window.setTimeout(() => {
               if (this.playbackSessionId === currentSession && !uiStateStore.isPageFading && !this.hookQuestionState.visible) {
                   this.advanceStory(nextLineId);
               }
           }, 2000); 
        } else {
          this.isLoading = false; 
        }
      } else {
        this.isLoading = false;
      }
    },

    checkAndTriggerRewardMilestone(rewardTypeStr: string) {
        if (!rewardTypeStr || rewardTypeStr === '无') return;
        const s2Store = useS2_1Store();
        const rewardConfigs = s2Store.rewardTypes;

        for (const key in rewardConfigs) {
            const config = rewardConfigs[key];
            if (rewardTypeStr.includes(config.type)) {
                const typeName = config.type;
                if (!this.rewardCounts[typeName]) this.rewardCounts[typeName] = 0;
                this.rewardCounts[typeName]++;
                
                if (this.rewardCounts[typeName] === config.value) {
                    uni.showModal({
                        title: '里程碑达成',
                        content: rewardTypeStr, 
                        showCancel: false,
                        confirmText: '确认'
                    });
                }
                break; 
            }
        }
    },

    async processAutoResult(autoResultData: any) {
        if (autoResultData.rewardType) {
            this.checkAndTriggerRewardMilestone(autoResultData.rewardType);
        }
        this.hookQuestionState.visible = false;
        const target = this.hookQuestionState.pendingTargetLine;
        this.hookQuestionState.data = null;
        this.hookQuestionState.pendingTargetLine = null;
        if (target) {
            this.advanceStory(target, false, true);
        }
    },

    async confirmHookOption(optionId: string) {
        const currentSession = this.playbackSessionId;
        const currentHookData = this.hookQuestionState.data;
        let finalOptionId = optionId;

        if (currentHookData && currentHookData.options) {
            const potentialVariantId = '0' + optionId + 'B'; 
            const variantOption = currentHookData.options.find((o: any) => o.optionId === potentialVariantId);
            if (variantOption) {
                const isVariant = Math.random() < 0.5;
                if (isVariant) finalOptionId = potentialVariantId;
            }
        }

        if (currentHookData && currentHookData.eventId) {
            this.lastSelectedOption = {
                eventId: currentHookData.eventId,
                optionId: finalOptionId,
                timestamp: Date.now()
            };
            const selectedOptionData = currentHookData.options.find((o: any) => o.optionId === finalOptionId);
            if (selectedOptionData) {
                if (selectedOptionData.rewardType) {
                    this.checkAndTriggerRewardMilestone(selectedOptionData.rewardType);
                }
            }
        }
        
        this.hookQuestionState.visible = false;
        await new Promise(resolve => setTimeout(resolve, 800)); 

        if (this.playbackSessionId !== currentSession) return;

        const target = this.hookQuestionState.pendingTargetLine;
        this.hookQuestionState.data = null;
        this.hookQuestionState.pendingTargetLine = null;

        if (target) {
            this.advanceStory(target, false, true); 
        }
    },

    // [New Action] 处理用户点击屏幕触发下一步
    handleUserNext() {
        console.log('[S_3_1] User triggered Next');
        
        // 1. 如果正在等待选项输入，点击无效
        if (this.isPlayerActionRequired || this.hookQuestionState.visible || this.previewState.visible) {
            console.log('[S_3_1] Waiting for user choice, ignoring Next');
            return;
        }

        // 2. 如果正在加载，忽略
        if (this.isLoading) return;

        // 3. 停止自动播放计时器
        this.clearAutoPlayTimer();

        // 4. 立即执行下一句
        if (this.nextLineId) {
            this.advanceStory(this.nextLineId);
        } else {
            console.log('[S_3_1] No next line to advance to.');
        }
    },

    async confirmPlayerDialogue() {
      console.log('[S_3_1] confirmPlayerDialogue');
      if (this.isPlayerActionRequired) {
        const currentSession = this.playbackSessionId; 
        const dataStore = useS2_1Store();
        const uiStateStore = useS104_UIStateStore();
        const currentCue = dataStore.currentCue;

        if (currentCue) {
          this.isPlayerActionRequired = false;
          const charInfo = dataStore.getCharacterInfo(currentCue.characterId);
          uiStateStore.$patch({
            playerDialogue: {
              visible: true,
              dialogue: {
                name: charInfo?.name || '',
                text: currentCue.text,
                imageUrl: currentCue.emotionImage || '',
              }
            }
          });

          await new Promise(resolve => setTimeout(resolve, 1500));
          if (this.playbackSessionId !== currentSession) return;
          uiStateStore.playerDialogue.visible = false;
          this.advanceStory(currentCue.next);
        }
      }
    },
    
    makeChoice(jumpToLineId: string) {
      const autoplayStore = useS3_2Store();
      autoplayStore.autoMode = 'x1'; 
      this.advanceStory(jumpToLineId);
    },
    
    resumePlayback() {
      const dataStore = useS2_1Store();
      if (!this.isPlayerActionRequired && dataStore.currentCue?.next) {
          this.advanceStory(dataStore.currentCue.next);
      }
    },

    confirmPreviewOption() {
        this.previewState.visible = false;
        const targetLine = this.previewState.data ? this.previewState.data.beatNo : null;
        if (targetLine) {
            this.advanceStory(targetLine, true, true);
        }
        this.previewState.data = null;
    }
  }
});