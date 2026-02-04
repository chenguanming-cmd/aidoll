// P_1_C_29_U7_utils.ts
import { Component } from 'vue';

// Defines the props interface for the matched library component CL_4 (Avatar).
export interface CL_4_Props {
  size?: number | 'large' | 'default' | 'small';
  shape?: 'circle' | 'square';
  icon?: string | Component;
  src?: string;
  alt?: string;
  srcSet?: string;
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';
}