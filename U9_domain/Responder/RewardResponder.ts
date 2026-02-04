import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';
import { useUserStore } from '@/U4_stores/user';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
 
export class RewardResponder {
  private static instance: RewardResponder;
  private isListening = false;
 
  private constructor() {}
 
  static getInstance(): RewardResponder {
    if (!RewardResponder.instance) {
      RewardResponder.instance = new RewardResponder();
    }
    return RewardResponder.instance;
  }
 
  start(): void {
    if (this.isListening) return;
    const voucherStore = useVoucherStore();
    const userStore = useUserStore();
    const snapshotStore = useStorySnapshotStore();
 
    voucherStore.$subscribe((mutation, state) => {
      const latest = state.vouchers[state.vouchers.length - 1];
      if (!latest) return;
 
      if (latest.payload?.event === 'VCH_REWARD_GRANT') {
        const items = latest.payload?.items ?? [];
        for (const it of items) {
          if (it.asset === 'gold') {
            if (!userStore.profile) {
              void userStore.fetchUserData().catch(() => {});
            }
            // 使用 diamondCount 作为金币的替身字段
            if (userStore.profile) {
              userStore.profile.diamondCount = (userStore.profile.diamondCount ?? 0) + Number(it.amount ?? 0);
            }
          }
        }
        snapshotStore.updateSnapshot('SNAPSHOT', {
          type: 'REWARD',
          items,
          message: '通关奖励已发放',
          timestamp: Date.now()
        });
        console.log('[RewardResponder] Reward granted:', items);
      }
 
      if (latest.payload?.event === 'VCH_KILL_R06') {
        snapshotStore.updateSnapshot('STATE', {
          state_delta: latest.payload?.state_delta ?? ['KILL_R06'],
          message: latest.payload?.message ?? 'Boss 击杀状态已更新',
          timestamp: Date.now()
        });
        console.log('[RewardResponder] State delta applied:', latest.payload?.state_delta);
      }
    });
 
    this.isListening = true;
    console.log('[RewardResponder] Started listening to Voucher Stream...');
  }
}
