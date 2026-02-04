import { MessageService } from './P_13_C_2_U10_service';
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export function useMessageApi() {
  const markMessageAsRead = (messageId: string) => {
    // 构造业务数据对象，与 A_Message.ts 中的结构保持一致
    const businessData = { 
      messageData: { 
        id: messageId 
      } 
    };

    // [FID_P13_C2_001] 执行字段编码映射
    // 映射规则: messageData -> FID_P13_C2_001
    const payload = mapToFid(businessData, FieldMapper.P_13_C_2);

    console.log(`API call to mark message ${messageId} as read. Payload:`, payload);
    
    // 实际调用服务
    return MessageService.markAsRead(messageId);
  };

  return {
    markMessageAsRead,
  };
}