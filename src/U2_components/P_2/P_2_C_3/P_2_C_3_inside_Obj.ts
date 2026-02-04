// ==========================================
// Component: P_2_C_3 (Title Display)
// FID Ref: FID_P2_C3_001, FID_P2_C3_002
// ==========================================

export interface IProps {
  /**
   * [FID_P2_C3_001] 当前显示的章节标题/副标题
   * Source: P_2 (Parent) -> Props
   */
  title: string;

  /**
   * [FID_P2_C3_002] 是否处于错误状态
   * Source: P_2 (Parent) -> Props
   */
  error?: boolean;
}