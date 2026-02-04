// P_1_C_9_inside_Obj.ts

export const propsDefinition = {
  src: {
    type: String,
    required: true,
    // ✅ 【修复】：将默认图片路径指向新的 P_12 目录，使用绝对路径避免被 assets 工具错误拼接
    default: '/static/images/P_12/User_01.png',
  },
  size: {
    type: [Number, String],
    default: 58,
  },
  shape: {
    type: String,
    default: 'circle',
  },
  fit: {
    type: String,
    default: 'cover',
  },
  alt: {
    type: String,
    default: 'User Avatar',
  },
};

export const emitsDefinition = ['error'];