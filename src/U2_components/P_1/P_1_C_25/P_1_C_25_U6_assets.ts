export function useAssets() {
  const backgroundImage = '/static/images/P_1/P_1_E_24.png';

  const carouselItems = [
    {
      id: 'char_1',
      name: 'Character 1',
      imageSrc: '/static/images/P_1/P_1_E_24.png'
    },
    {
      id: 'char_2',
      name: 'Character 2',
      imageSrc: '/static/images/P_1/P_1_E_24_1.png'
    },
    {
      id: 'char_3',
      name: 'Character 3',
      imageSrc: '/static/images/P_1/P_1_E_24_2.png'
    }
  ];

  return {
    backgroundImage,
    carouselItems,
  };
}