export function useControl(emit: (event: 'click') => void) {

  const handleClick = () => {

    emit('click');

  };



  return {

    handleClick,

  };

}