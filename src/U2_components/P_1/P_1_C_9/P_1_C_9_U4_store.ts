import { storeToRefs } from 'pinia';
// 假设全局 User Store 位于 U4_stores/user，根据 P_12 的引用路径反推
import { useUserStore as useGlobalUserStore } from '../../../U4_stores/user';

export function useUserStore() {
  // 获取全局 Pinia Store 实例
  const globalStore = useGlobalUserStore();
  
  // 使用 storeToRefs 保持响应性，这样解构出来的属性在 Vue 组件中依然是响应式的
  const { profile, isLoggedIn } = storeToRefs(globalStore);

  // 构造一个适配层对象，保持与原有 P_1_C_9 代码的接口兼容性
  // 这样就不需要重写大量组件逻辑，只需替换这个文件即可
  const state = {
    // 使用 getter/setter 代理到全局 store
    get profile() { return profile.value; },
    set profile(val) { globalStore.profile = val; },
    
    get isLoggedIn() { return isLoggedIn.value; },
    set isLoggedIn(val) { globalStore.isLoggedIn = val; },
    
    // 如果原代码中使用了 notifications，也可以在这里映射
    notifications: globalStore.notifications || {}
  };

  return {
    state,
    // 直接暴露全局 store 的 action
    fetchUserData: globalStore.fetchUserData,
    logout: globalStore.logout,
  };
}

export const P_1_C_9_U4_store = {};