import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_19_inside_Obj';

export function useComponentStyles(_: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute', left: '10px', top: '20px', width: '365px', height: '53px', zIndex: 11
  });
  const inputStyle = reactive<CSSProperties>({
    width: '100%', height: '100%', lineHeight: '23px', borderRadius: '16px',
    backgroundColor: 'rgba(0,0,0,0.7)', color: 'rgba(255,255,255,1)',
    fontSize: '16px', textAlign: 'left', fontFamily: 'PingFangSC-regular',
    // 默认透明 1px 边框，占位避免聚焦跳动
    border: '1px solid rgba(255,255,255,0)',
    outline: 'none',
    padding: '0 15px', boxSizing: 'border-box'
  });
  return { containerStyle, inputStyle };
}
