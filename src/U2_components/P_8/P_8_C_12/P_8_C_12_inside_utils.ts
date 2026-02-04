import { computed } from 'vue';



interface IContainerProps {

  direction?: 'horizontal' | 'vertical';

}



export function useContainer(props: IContainerProps) {

  const containerClasses = computed(() => {

    const classes = ['custom-container'];

    if (props.direction) {

      classes.push(`is-${props.direction}`);

    } else {

      classes.push('is-horizontal');

    }

    return classes;

  });



  return {

    containerClasses,

  };

}