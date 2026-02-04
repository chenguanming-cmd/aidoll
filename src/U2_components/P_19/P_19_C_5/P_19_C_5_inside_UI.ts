import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_19_C_5_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    bottom: '0px',
    left: '0px',
    width: '100%',
    backgroundColor: '#121115',
    boxSizing: 'border-box',
    padding: '20px 0',
  });

  const titleTextStyle = reactive<CSSProperties>({
    width: 'auto',
    padding: '0 20px',
    marginBottom: '15px',
    height: '31px',
    lineHeight: '31px',
    color: 'rgba(255,255,255,1)',
    fontSize: '22px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
  });

  const titleContent = 'Share';

  return {  
    containerStyle,
    titleTextStyle,
    titleContent,
  };
}