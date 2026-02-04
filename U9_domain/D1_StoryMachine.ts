// src/U9_domain/D1_StoryMachine.ts

import { useS104_UIStateStore } from '@/U4_stores/S_104/S_104_uiState';
import { useS2_1Store } from '@/U4_stores/S_104/S_2_1';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import type { ICue } from './D1_story_types';
import type { IEventHandler } from './D1_IEventHandler';

import { playMusic, playSoundEffect, unlockAudio } from '@/U7_utils/audioPlayer';

import * as D1_1 from './D1/D1_1_PlayDialogue';
import * as D1_2 from './D1/D1_2_PlayerChoice';
import * as D1_4 from './D1/D1_4_BranchingNode';
import * as D1_6 from './D1/D1_6_PlotQuestion';

const handlerRegistry: Record<string, IEventHandler> = {
    'D1_1_PlayDialogue': D1_1,
    'D1_2_PlayerChoice': D1_2,
    'D1_4_BranchingNode': D1_4,
    'D1_6_PlotQuestion': D1_6,
};

let currentChapterId: string | null = null;
// 【代码修改】: 删除了 isAudioContextUnlocked 状态变量
// let isAudioContextUnlocked = false;

export const StoryMachine = {
    getChapterIdFromLineId(lineId: string): string | null {
        if (!lineId) return null;
        const mainChapterMatch = lineId.match(/^A\d{2}/);
        if (mainChapterMatch) {
            return mainChapterMatch[0];
        }
        const sideChapterMatch = lineId.match(/^A\d{6}/);
        if (sideChapterMatch) {
            return sideChapterMatch[0];
        }
        return null;
    },

    async process(cue: ICue): Promise<string | null> {
        const uiStore = useS104_UIStateStore();
        const dataStore = useS2_1Store();

        console.log(`[StoryMachine] Processing Event: ${cue.EventType} | Line: ${cue.lineId}`);

        // 【代码修改】: 删除了在 StoryMachine 中尝试解锁音频的逻辑。
        // 这是导致问题的核心，因为它会在没有用户交互的情况下执行，从而被浏览器阻止。
        // 音频解锁现在完全由 P_3.vue 中的 handleClick 函数负责。

        const chapterId = this.getChapterIdFromLineId(cue.lineId);
        if (chapterId && chapterId !== currentChapterId) {
            currentChapterId = chapterId;
            const chapterInfo = dataStore.chapters.find(c => c.id === chapterId);
            console.log(`%c[StoryMachine] Chapter changed to: ${chapterId}`, 'color: green');
            if (chapterInfo && chapterInfo.backgroundMusic) {
                console.log(`%c[StoryMachine] Found BGM: ${chapterInfo.backgroundMusic}`, 'color: green; font-weight: bold;');
                playMusic(chapterInfo.backgroundMusic);
            }
        }

        if (cue.shotSound) {
            playSoundEffect(cue.shotSound);
        }
        if (cue.emotionSound) {
            playSoundEffect(cue.emotionSound);
        }

        const handler = handlerRegistry[cue.EventType];
        if (!handler) {
            console.error(`[StoryMachine] Event handler not found: ${cue.EventType}`);
            return null;
        }

        uiStore.hideAll();
        const uiUpdate = handler.getUIUpdate(cue);
        uiStore.$patch(uiUpdate);

        // [New] Shared Mem (Output Protocol) Update
        // Satisfies the requirement: WASM Kernel -> Shared Mem -> Render DC
        const snapshotStore = useStorySnapshotStore();
        
        // Extract text from UI Update (simplified logic)
        let text = '';
        let speakerType = 'heroine'; // default
        
        if (uiUpdate.heroineDialogue?.visible) {
             text = uiUpdate.heroineDialogue.dialogue;
             speakerType = 'heroine';
        }
        else if (uiUpdate.playerDialogue?.visible) {
             text = uiUpdate.playerDialogue.dialogue;
             speakerType = 'player';
        }
        else if (uiUpdate.narratorDialogue?.visible) {
             text = uiUpdate.narratorDialogue.text;
             speakerType = 'narrator';
        }

        snapshotStore.updateSnapshot('STORY_MACHINE', {
            text: text,
            speakerType: speakerType,
            charId: cue.characterId,
            state: cue.EventType === 'D1_4_BranchingNode' ? 1 : 0, // 1: Branching
            currentScript: cue.scriptId,
            timestamp: Date.now()
        });

        return handler.process(cue);
    }
};