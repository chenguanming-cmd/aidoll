import { computed, VNode, Component } from 'vue';

export interface IContainerProps {
  direction?: 'horizontal' | 'vertical';
}

export function useContainer(props: IContainerProps, slots: { default?: () => VNode[] }) {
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
        return tag === 'ElHeader' || tag === 'ElFooter';
      });
    }
    return false;
  });

  return {
    isVertical,
  };
}