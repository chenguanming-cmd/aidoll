// File: P_99_C_2_inside_State.ts
import { computed } from 'vue';
import { currentRouteInfo } from '../../../U5_router/U5_state';
import { pageToComponentMap, pageGroupMap } from '../../../U5_router/U5_map';

// A type for the tab identifiers ensures type safety.
export type TabIdentifier = 'C7' | 'C8' | 'C9' | 'C10';

export function useState() {
  const activeTab = computed<TabIdentifier | null>(() => {
    let currentPageId = currentRouteInfo.pageId; // e.g., 'P_14'
    if (!currentPageId) return null;


    const parentPageId = pageGroupMap[currentPageId]; // Look up 'P_14', get 'P_13'
    if (parentPageId) {
      currentPageId = parentPageId; // If so, use the parent page ID for highlighting.
    }

    const componentId = pageToComponentMap[currentPageId]; // e.g., 'P_99_C_8'
    if (!componentId) return null;

    const match = componentId.match(/^P_99_C_(\d+)$/);
    return match ? `C${match[1]}` as TabIdentifier : null;
  });

  return {
    activeTab,
  };
}