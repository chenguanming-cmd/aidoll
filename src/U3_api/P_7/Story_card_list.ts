// ============================================================================
// File: src/U3_api/P_7/Story_card_list.ts
// Description: [Req: B-126, B-131, B-197] P_7 场景 API
// Logic: 隔离 Store 与数据源。此处集成了 Mock 数据以确保 UI 可视化。
// ============================================================================

import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

type HttpMethod = 'GET' | 'POST'

interface ApiOptions {
  base?: string
  headers?: Record<string, string>
}

const BASE = '/api/p7'

// --- Mock Data Definitions (保持你的原始数据不变) ---
const MOCK_CATEGORIES = [
  { id: 'cat_1', name: '热门推荐' }, 
  { id: 'cat_2', name: '都市' }, 
  { id: 'cat_3', name: '古风' },
  { id: 'cat_4', name: '悬疑' }, 
  { id: 'cat_5', name: '科幻' }, 
  { id: 'cat_6', name: '校园' },
  { id: 'cat_7', name: '奇幻' },
];

const MOCK_TOP_STORIES = [
  { id: 'top_1', imageUrl: '/static/images/P_7/banner_1.png', title: '热门故事推荐', isHot: true, isNew: false },
  { id: 'top_2', imageUrl: '/static/images/P_7/banner_2.png', title: '本周新书', isHot: false, isNew: true },
];

function generateMockStories(filter: string) {
    const gridItems = Array.from({ length: 20 }, (_, i) => {
        const id = `grid_${filter}_${i}`;
        return {
            id,
            imageUrl: `/static/images/P_7/cover_${(i % 5) + 1}.png`, 
            title: `${filter === 'all' ? '剧情' : filter} - ${i}`,
            isHot: i % 3 === 0,
            isNew: i % 4 === 0
        };
    });
    return {
        top: filter === 'all' ? MOCK_TOP_STORIES : [], // 仅 All tab 显示 Top Banner
        grid: gridItems
    };
}
// -----------------------------------------------------------

async function http<T>(url: string, method: HttpMethod, body?: any, opt: ApiOptions = {}): Promise<T> {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));

  // --- MOCK 拦截逻辑 ---
  if (url.includes('/categories')) return MOCK_CATEGORIES as unknown as T;
  if (url.includes('/stories')) {
      // 简单模拟根据 filter 返回不同数据
      const filter = url.includes('filter=') ? 'filtered' : 'all';
      // 注意：这里为了保持原有逻辑，简单解析一下 URL 里的 filter 参数
      // 实际 URL 是 /stories?filter=xxx&cat=xxx
      const urlObj = new URL('http://dummy' + url); 
      const filterParam = urlObj.searchParams.get('filter') || 'all';
      
      return generateMockStories(filterParam) as unknown as T;
  }
  // -------------------

  const res = await fetch(`${opt.base ?? BASE}${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(opt.headers ?? {})
    },
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) {
    const text = await res.text().catch(() => 'Unknown error')
    throw new Error(`API Error ${res.status}: ${text}`)
  }
  return res.json()
}

// --- 触发剧情/行为 ---
export interface TriggerBehaviorReq {
  code: string
  payload?: Record<string, any>
}
export interface TriggerBehaviorRes {
  success: boolean
  data?: any
  message?: string
}

export const CatalogStoryServiceAPI = {
  async triggerBehavior(code: string, payload?: Record<string, any>): Promise<TriggerBehaviorRes> {
    try {
      return await http<TriggerBehaviorRes>('/behavior', 'POST', { code, payload })
    } catch (e: any) {
      return { success: false, message: e?.message ?? 'NETWORK_ERROR' }
    }
  }
}

// --- 类型定义 ---
export interface P7Category {
    id: string;
    name: string;
    [key: string]: any;
}
export interface P7StoryItem {
    id: string;
    title: string;
    imageUrl: string;
    isHot?: boolean;
    isNew?: boolean;
    [key: string]: any;
}
export interface P7StoryList { 
    top: P7StoryItem[]; 
    grid: P7StoryItem[] 
}

export const P7QueryAPI = {
  /**
   * [API] 获取分类列表
   */
  async fetchCategories(): Promise<P7Category[]> {
    try {
      return await http<P7Category[]>('/categories', 'GET')
    } catch {
      return []
    }
  },

  /**
   * [API] 获取故事列表
   * 修改：增加 mapToFid 映射逻辑
   */
  async fetchStories(params?: { filter?: string, categoryId?: string }): Promise<P7StoryList> {
    
    // ================= [START] 字段映射监控区域 =================
    try {
        // 1. 准备业务数据 (对应 FieldMapper.P_7 中的键名)
        const businessData = {
            activeFilter: params?.filter,       // 对应 FID_P7_001
            activeCategory: params?.categoryId  // 对应 FID_P7_002
        };
        
        // 2. 映射为 FID 并打印
        const payload = mapToFid(businessData, FieldMapper.P_7);
        console.log('[API] Fetching Stories. Transmitting Payload (FID Mapped):', payload);
        // 预期输出: { "FID_P7_001": "latest", "FID_P7_002": "cat_1" }
    } catch (e) {
        console.warn('[API] Mapping warning:', e);
    }
    // ================= [END] 字段映射监控区域 ===================

    try {
      const queryParams = new URLSearchParams();
      if (params?.filter) queryParams.append('filter', params.filter);
      if (params?.categoryId) queryParams.append('cat', params.categoryId);
      
      const queryString = queryParams.toString();
      const url = queryString ? `/stories?${queryString}` : '/stories';

      return await http<P7StoryList>(url, 'GET')
    } catch {
      return { top: [], grid: [] }
    }
  }
}