/**
 * @file Animation utilities barrel file.
 * This file re-exports all individual animation modules from their respective
 * subdirectories for easy and centralized importing across the application.
 */

// --- 核心逻辑与类型定义 ---
// Explicitly export non-conflicting members from abstractions
export type { ApplyCSSAnimationOptions, AnimationController, CSSAnimationData, ComplexCSSAnimationData, AnimateMathOptions } from './abstractions';
export { createCssPlayer, createComplexCssPlayer, clearCSSAnimation, animateWithEquation } from './abstractions';

// --- 动态动画 (数学方程) ---
export * from './Dynamic/M1001';
export * from './Dynamic/M1002';
export * from './Dynamic/M1003';
export * from './Dynamic/M1004';
export * from './Dynamic/M1005';
export * from './Dynamic/M1006';
export * from './Dynamic/M1007';
export * from './Dynamic/M1008';
export * from './Dynamic/M1009';
export * from './Dynamic/M1010';
export * from './Dynamic/M1011';
export * from './Dynamic/M1012';
export * from './Dynamic/M1013';
export * from './Dynamic/M1014';
export * from './Dynamic/M1015';

// --- 效果动画 (CSS Keyframes) ---
export * from './Effect/M2001';
export * from './Effect/M2002';
export * from './Effect/M2003';
export * from './Effect/M2004';
export * from './Effect/M2005';
export * from './Effect/M2006';
export * from './Effect/M2007';

// --- 入场/出场动画 (CSS Keyframes) ---
export * from './In_out/M0001';
export * from './In_out/M0002';
export * from './In_out/M0003';
export * from './In_out/M0004';
export * from './In_out/M0005';
export * from './In_out/M0006';
export * from './In_out/M0007';
export * from './In_out/M0008';