// U9_domain/Chat/D6_4.ts
import { resolveFeedbackByRoleId } from "./engine";
export const D6_4 = {
  type: "FeedbackFormulaResolved",
  exec(roleId: string, affinityValue: number) {
    const row = resolveFeedbackByRoleId(roleId, affinityValue);
    return { feedbackRow: row, K: row.K, at: Date.now() };
  }
};
