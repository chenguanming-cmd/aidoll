import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  // 该组件没有定义路由行为
  const navigate = (page: string) => {
    appNavigate(page);
  };
  return {
    navigate,
  };
}