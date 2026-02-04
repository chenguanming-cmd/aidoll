import { Component } from 'vue';

export interface IOptionData {
  id: string;
  text: string;
}

export interface IProps {
  optionData: IOptionData;
  disabled?: boolean;
}

export interface IButtonProps {
  disabled?: boolean;
  tag?: string | Component;
  loading?: boolean;
  round?: boolean;
  circle?: boolean;
}