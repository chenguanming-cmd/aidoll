<template>
  <div v-if="uiStateStore.isChapterSelectionVisible">
    <div :style="maskStyle" @click="handleClose"></div>
    
    <div :style="containerStyle" @click.stop @wheel.prevent="handleWheel">
      <div :style="p3E33Style">{{ p3E33Text }}</div>

      <P_3_C_34 :display-chapters="displayChapters" @move="moveSelection" />

      <P_3_C_35 @confirm="handleChapterConfirmation" :disabled="!selectedChapterId" />

      <P_3_C_36 :visible="isUnlockTipVisible" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, computed } from 'vue';
import { useUI } from './P_3_C_33_inside_UI';
import { useS2_1Store, useS104_UIStateStore, useS3_3Store, useS3_1Store } from '@/U4_stores/S_104';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { BranchDispatchDC } from '@/U7_utils/P_3DC/BranchDispatchDC';
import type { IProps } from './P_3_C_33_inside_Obj';

import P_3_C_34 from '../P_3_C_34/P_3_C_34.vue';
import P_3_C_35 from '../P_3_C_35/P_3_C_35.vue';
import P_3_C_36 from '../P_3_C_36/P_3_C_36.vue';

const props = defineProps<IProps>();

const storyDataStore = useS2_1Store();
const uiStateStore = useS104_UIStateStore();
const chapterSelectStore = useS3_3Store();
const storyController = useS3_1Store();
const snapshotStore = useStorySnapshotStore();

const { maskStyle, containerStyle, p3E33Style, p3E33Text } = useUI(props);

const selectedChapterId = ref<string | null>(null);
const isUnlockTipVisible = ref(false);

// 接入 T06 门控逻辑
const isChapterUnlocked = computed(() => {
    if (!selectedChapterId.value) return false;
    // 检查 unlock_map，如果存在且为 true 则解锁
    // 默认 S09, S16 等需要解锁，其他可能默认解锁 (视具体业务而定，这里假设未在 map 中则锁定，或者根据前缀判断)
    // 为兼容旧逻辑，假设 map 中没有的默认解锁 (或者反之)
    // 根据 T06，S09/S16/S31 是受控的。
    // 简单起见：如果 id 在 unlock_map 中且为 true，则解锁。
    // 如果 id 不在 map 中，我们假设它是基础章节，默认解锁 (或者需要进一步配置)
    // 这里我们假设 map 存储的是 "已解锁" 的集合。
    // 针对 T06 测试，S16 初始应该是锁定的。
    
    // 临时逻辑：如果 map 中有记录，以 map 为准；否则默认解锁 (方便测试其他章节)
    // 但对于 S16, S09, S31，它们应该在 map 中初始化为 false (或不存在即锁)
    // 让我们假设：只有明确在 unlock_map 中为 true 的才解锁 (严格模式)
    // 但这样会导致初始章节无法进入。
    // 妥协：只对特定 ID 进行检查
    const lockedChapters = ['S09', 'S16', 'S31'];
    if (lockedChapters.includes(selectedChapterId.value)) {
        return !!snapshotStore.unlock_map[selectedChapterId.value];
    }
    return true;
});

// 初始化逻辑：打开面板时，定位到当前主线章节
watch(() => uiStateStore.isChapterSelectionVisible, (isVisible) => {
  if (isVisible) {
    const currentLine = storyController.currentLineId;
    const mainChapters = storyDataStore.mainChapters;
    
    if (currentLine && mainChapters.length > 0) {
        // 尝试匹配主线ID (取前3位，例如 A08)
        const mainIdPrefix = currentLine.substring(0, 3); 
        const found = mainChapters.find(c => c.id === mainIdPrefix);
        
        if (found) {
            selectedChapterId.value = found.id;
        } else {
            selectedChapterId.value = mainChapters[0].id;
        }
    } else if (mainChapters.length > 0) {
        selectedChapterId.value = mainChapters[0].id;
    }
    
    isUnlockTipVisible.value = false;
  }
});

// 计算当前显示的5个章节
const displayChapters = computed(() => {
  const chapters = storyDataStore.mainChapters;
  
  if (!selectedChapterId.value || chapters.length === 0) return {};
  
  const currentIndex = chapters.findIndex(c => c.id === selectedChapterId.value);
  
  if (currentIndex === -1) {
    return { current: chapters[0] }; 
  }
  
  return {
    prev2: chapters[currentIndex - 2] || null,
    prev1: chapters[currentIndex - 1] || null,
    current: chapters[currentIndex],
    next1: chapters[currentIndex + 1] || null,
    next2: chapters[currentIndex + 2] || null,
  };
});

// 处理滚动/移动选择
const moveSelection = (offset: 1 | -1) => {
  const chapters = storyDataStore.mainChapters;
  const currentIndex = chapters.findIndex(c => c.id === selectedChapterId.value);
  
  if (currentIndex === -1) return;

  const newIndex = currentIndex + offset;
  // 边界检查
  if (newIndex >= 0 && newIndex < chapters.length) {
    selectedChapterId.value = chapters[newIndex].id;
  }
};

// 【重要修复】处理确认按钮点击与数据校验
const handleChapterConfirmation = () => {
  if (!selectedChapterId.value) return;

  if (isChapterUnlocked.value) {
    console.log(`Confirming chapter jump to: ${selectedChapterId.value}`);

    // 1. 构建标准起始ID (规则: ChapterID + "00000101")
    // 例如: A01 -> A0100000101
    const targetLineId = selectedChapterId.value + "00000101";
    
    // 2. 【新增】数据关联性校验
    // 确保计算出的 targetLineId 真实存在于 story_data.json 中
    const cueExists = storyDataStore.getCueById(targetLineId);
    
    if (cueExists) {
        // 数据有效，安全跳转
        storyController.startGame(targetLineId); 
        handleClose();
    } else {
        console.error(`[P_3_C_33] Critical Error: Target line ${targetLineId} does not exist in story configuration!`);
        // 可选：在这里添加一个 UI 提示告诉用户章节数据缺失
        // 临时策略：尝试跳到该章节ID对应的第一条数据（需 store 支持遍历，此处仅做 console 警告）
    }

  } else {
    // T06: 触发门控评估，获取锁定提示
    console.log(`[P_3_C_33] Chapter ${selectedChapterId.value} is locked. Triggering evaluation.`);
    BranchDispatchDC.dc_gate_evaluate('USER_CLICK_LOCK');
    
    isUnlockTipVisible.value = true;
    setTimeout(() => { isUnlockTipVisible.value = false; }, 3000);
  }
};

const handleClose = () => {
  uiStateStore.setChapterSelectionVisible(false);
};

// 滚轮支持
let wheelTimeout: ReturnType<typeof setTimeout> | null = null;
const handleWheel = (event: WheelEvent) => {
  if (wheelTimeout) return;
  if (event.deltaY < 0) moveSelection(-1); // 向上滚
  else if (event.deltaY > 0) moveSelection(1); // 向下滚
  wheelTimeout = setTimeout(() => { wheelTimeout = null; }, 100);
};
</script>