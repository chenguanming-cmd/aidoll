import { FactEvent, useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { useVoucherStore, VoucherEvent } from '@/U4_stores/S_Voucher/VoucherStore';
import { FieldMapper } from '@/U7_utils/FieldMapper';

// 模拟的 OPE_DEP 裁决引擎
// 职责：监听 BE_SAGADAT (FactStore) -> 运行业务规则 -> 生成凭证 -> 写入 DEPDAT (VoucherStore)

export class DepEngine {
  private static instance: DepEngine;
  private isListening = false;

  private constructor() {}

  static getInstance(): DepEngine {
    if (!DepEngine.instance) {
      DepEngine.instance = new DepEngine();
    }
    return DepEngine.instance;
  }

  /**
   * 启动裁决引擎
   * 在真实场景中，这是一个独立的后端服务或 Flink Job
   * 在这里，我们通过订阅 Pinia Store 的变化来模拟流式处理
   */
  start() {
    if (this.isListening) return;
    
    const factStore = useFactStore();
    
    // 简单模拟：订阅 store 的 action 调用或轮询
    // 由于 Pinia $subscribe 主要监听 state 变化，我们这里简化处理：
    // 每次 factStore 发生变化时，检查是否有未处理的 fact
    // (为了演示简单，我们直接 Hook 到 FactStore 的 append 动作，或者由 FactStore 主动调用)
    
    // 更解耦的方式：FactStore 发布一个全局事件，DEP 监听该事件
    // 这里我们采用 Monkey Patch 或者简单的回调注入（为了不修改 FactStore 太多）
    // 或者直接利用 Pinia $subscribe
    
    factStore.$subscribe((mutation, state) => {
      // 仅当 events 数组增加时触发
      if (mutation.type === 'direct' || mutation.type === 'patch object') {
         // 简化：获取最新的一个事件进行处理
         // 真实场景需要维护 offset
         const lastEvent = state.events[state.events.length - 1];
         if (lastEvent) {
           this.processFact(lastEvent);
         }
      }
    });

    this.isListening = true;
    console.log('[DEP Engine] Started listening to Fact Stream...');
  }

  /**
   * 处理单个事实因
   */
  private async processFact(fact: FactEvent) {
    console.log('[DEP Engine] Processing fact:', fact.header.traceId);

    // 路由到不同的规则处理器
    if (fact.header.domain === 'AUTH') {
      await this.handleAuthRule(fact);
    }
  }

  /**
   * AUTH 域规则处理器
   */
  private async handleAuthRule(fact: FactEvent) {
    const { payload, header } = fact;
    const phone = payload[FieldMapper.P_0.phoneNumber];
    const code = payload[FieldMapper.P_0.verificationCode];

    // --- 模拟业务规则 ---
    // 规则 1: 验证码必须是 '123456' (模拟)
    const isValid = code === '123456';
    
    // 生成凭证
    const voucherStore = useVoucherStore();
    
    if (isValid) {
      const successVoucher: VoucherEvent = {
        header: {
          traceId: header.traceId,
          timestamp: Date.now(),
          type: 'VOUCHER',
          domain: 'AUTH'
        },
        payload: {
          status: 'SUCCESS',
          userId: 'user_' + phone, // 模拟生成的用户ID
          token: 'mock_token_' + Date.now(),
          message: 'Login successful'
        }
      };
      voucherStore.append(successVoucher);
    } else {
      const failVoucher: VoucherEvent = {
        header: {
          traceId: header.traceId,
          timestamp: Date.now(),
          type: 'VOUCHER',
          domain: 'AUTH'
        },
        payload: {
          status: 'FAILURE',
          reason: 'Invalid verification code',
          code: 'AUTH_001'
        }
      };
      voucherStore.append(failVoucher);
    }
  }
}
