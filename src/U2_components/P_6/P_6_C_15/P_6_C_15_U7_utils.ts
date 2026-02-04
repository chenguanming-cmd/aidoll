import { computed, VNode, Component, Slots } from 'vue';

export interface IContainerProps {
  direction?: 'horizontal' | 'vertical';
}

export function useContainer(props: IContainerProps, slots: Slots) {
  const isVertical = computed(() => {
    if (props.direction === 'vertical') {
      return true;
    }
    if (props.direction === 'horizontal') {
      return false;
    }
    if (slots && slots.default) {
      const vNodes: VNode[] = slots.default();
      return vNodes.some((vNode) => {
        const tag = (vNode.type as Component)?.name;
        // Based on docs, vertical if Header or Footer is present
        return tag === 'ElHeader' || tag === 'ElFooter';
      });
    }
    return false;
  });

  return {
    isVertical,
  };
}