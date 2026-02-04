import { appNavigate } from '../../../U5_router/U5_router';

export function navigateToUserPage() {
  const componentId = 'P_14'; // 修正为跳转到 P_14 (Event 80 目标)
  appNavigate(componentId);
}