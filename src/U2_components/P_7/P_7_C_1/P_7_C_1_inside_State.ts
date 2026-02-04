import { ref, readonly } from 'vue'

const thumbHeight = ref(0) // 百分比 0-100
const thumbTop = ref(0)    // 百分比 0-100

export function useScrollbarState() {
  const setThumbState = ({ height, top }: { height?: number; top?: number }) => {
    if (typeof height === 'number') {
      thumbHeight.value = Math.max(0, Math.min(100, height))
    }
    if (typeof top === 'number') {
      thumbTop.value = Math.max(0, Math.min(100, top))
    }
  }

  return {
    thumbHeight: readonly(thumbHeight),
    thumbTop: readonly(thumbTop),
    setThumbState,
  }
}
