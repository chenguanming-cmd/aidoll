import { Component } from 'vue';
export interface IProps {
  // [FID_P99_C12_001]
  text?: string;
  disabled?: boolean;
  // ... others
}
export interface IEmits {
  (e: 'click', event: MouseEvent): void;
}