// File: P_99_C_1_inside_State.ts
import { computed } from 'vue';
import { currentRouteInfo } from '../../../U5_router/U5_state';
import { pageToComponentMap, pageGroupMap } from '../../../U5_router/U5_map';

export type TabIdentifier = 'C3' | 'C4' | 'C5' | 'C6';

export function useState() {
  // [FID_P99_C1_002]
  const activeTab = computed<TabIdentifier | null>(() => {
    let currentPageId = currentRouteInfo.pageId; 
    if (!currentPageId) return null;
    const parentPageId = pageGroupMap[currentPageId]; 
    if (parentPageId) {
      currentPageId = parentPageId; 
    }
    const componentId = pageToComponentMap[currentPageId]; 
    if (!componentId) return null;

    const match = componentId.match(/^P_99_C_(\d+)$/);
    return match ? `C${match[1]}` as TabIdentifier : null;
  });

  return {
    activeTab,
  };
}