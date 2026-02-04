import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  
  // 1. 组件在屏幕上的绝对定位
  // 修改点：原先的 left: 1100px 太大了，超出了 440px 的容器宽度
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '360px',   // (440 - 90)/2 ≈ 175 居中显示
    top: '230px',    // 靠上位置
    zIndex: 999,     
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    pointerEvents: 'none', 
  });

  // 2. 圆形倒计时容器
  const circleStyle = reactive<CSSProperties>({
    width: '60px',
    height: '60px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    borderRadius: '50%',
    boxShadow: '0 0 15px rgba(255, 223, 0, 0.4)',
    marginBottom: '8px',
  });

  // 3. 圆圈内文本 (rewardAmount)
  const innerTextStyle = reactive<CSSProperties>({
    color: '#FFFFFF',
    fontSize: '16px', // 稍微调小一点适配移动端
    fontWeight: 'bold',
    fontFamily: 'Arial, sans-serif', 
    textShadow: '0 2px 4px rgba(0,0,0,1)',
  });

  // 4. 底部标签 (SR + XX%)
  const bottomLabelStyle = reactive<CSSProperties>({
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: '#FFD700',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    border: '1px solid #FFD700',
    boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
    whiteSpace: 'nowrap', // 防止换行
  });

  return { componentStyle, circleStyle, innerTextStyle, bottomLabelStyle };
}