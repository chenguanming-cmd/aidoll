import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    // 保留了必要的定位属性
    position: 'absolute',
    zIndex: 2,
    border: 'none',

    // --- 根据您的新需求更新和添加的样式 ---
    left: '25px',
    top: '781px',
    width: '391px',
    height: '55px',
    lineHeight: '50px',      
    borderRadius: '15px',       
    background: 'linear-gradient(180deg, rgba(251,95,202,1) 0%, rgba(105,0,72,0) 100%)',
    color: 'rgba(255,255,255,1)',
    fontSize: '22px',  
    textAlign: 'center', 
    fontFamily: 'PingFangSC-bold',
  });

  return { componentStyle };
}