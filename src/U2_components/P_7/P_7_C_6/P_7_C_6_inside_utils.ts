import { computed } from 'vue';



// A simplified props interface for the utility function

interface IContainerProps {

  direction?: 'horizontal' | 'vertical';

}



export function useContainer(props: IContainerProps) {

  const containerClasses = computed(() => {

    const classes = ['custom-container'];

    if (props.direction) {

      classes.push(`is-${props.direction}`);

    }

    return classes;

  });



  return {

    containerClasses,

  };

}