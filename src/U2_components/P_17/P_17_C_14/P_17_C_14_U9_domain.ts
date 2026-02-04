// 修改引入方式：从 'import * as' 改为具名引入 'import { ... }'
import { PaymentService, UserAccountService } from './P_17_C_14_U10_service';

/**
 * Interface to the Payment Processing domain.
 */
export const PaymentProcessing = {
  initiatePurchase: (details: any) => {
    // 现在 PaymentService 指向正确的对象，拥有 processPayment 方法
    return PaymentService.processPayment(details);
  },
};

/**
 * Interface to the User Management domain.
 */
export const UserManagement = {
  updateUserMembership: (userId: string, membershipId: string) => {
    // 同理，UserAccountService 现在也能正确调用 updateMembership
    return UserAccountService.updateMembership(userId, membershipId);
  },
};