export const ui = {
  containerStyle: {
    position: 'absolute',
    left: '97px', // 居中调整: (394 - 200) / 2 = 97
    top: '500px', // 位于 Loading text 上方一点
    width: '200px',
    height: '6px', // 稍微变细一点更精致
    backgroundColor: 'rgba(255,255,255,0.2)', // 半透明底色
    borderRadius: '3px',
    overflow: 'hidden',
    zIndex: 3, // 确保在底图之上
  },
  progressStyle: {
    height: '100%',
    backgroundColor: 'rgba(210,185,150,1)', // 金色
    borderRadius: '3px',
    transition: 'width 0.1s linear',
  }
};
