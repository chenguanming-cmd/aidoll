// ============================================================================
// Component: P_12_C_1 (User Avatar)
// FID: FID_P12_C1_001
// ============================================================================

export const propsDefinition = {
  src: {
    type: String,
    required: true,
    default: '',
  },
};

// [Fix] 添加缺失的 emitsDefinition 导出
export const emitsDefinition = ['click'];