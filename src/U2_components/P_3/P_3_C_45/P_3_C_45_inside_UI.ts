import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  // 组件整体定位（参考红框位置）
  // 位于屏幕上方中间偏下位置，或者是左侧，根据图示调整
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '10%',
    top: '230px', // 假设位置
    transform: 'translateX(-50%)', // 居中
    width: 'auto',
    minWidth: '120px', 
    zIndex: 99,     // 确保在背景之上
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  });

  const scoreContainerStyle = reactive<CSSProperties>({
    // 分数区域的容器样式
    marginTop: '5px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  });

  return { componentStyle, scoreContainerStyle };
}

export function useTextStyles() {
  // 1. 粉色文本 (Feedback)
  const pinkTextStyle = reactive<CSSProperties>({
    color: '#FF69B4', // Pink / HotPink
    fontSize: '18px',
    fontWeight: 'bold',
    textAlign: 'center',
    textShadow: '0 1px 2px rgba(0,0,0,0.8)', // 黑色阴影增加在深色背景上的可读性
    fontFamily: 'PingFangSC-Semibold, sans-serif',
    whiteSpace: 'nowrap'
  });

  // 2. 紫色文本 (Score)
  const purpleTextStyle = reactive<CSSProperties>({
    color: '#A020F0', // Purple
    fontSize: '36px',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: '1.2',
    fontFamily: 'Impact, Arial, sans-serif', 
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
  });

  // 3. Total Score 小标题
  const labelStyle = reactive<CSSProperties>({
    color: '#D8BFD8', // Thistle (浅紫色)
    fontSize: '12px',
    textAlign: 'center',
    marginTop: '-2px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    textShadow: '0 1px 2px rgba(0,0,0,0.8)'
  });

  return { pinkTextStyle, purpleTextStyle, labelStyle };
}