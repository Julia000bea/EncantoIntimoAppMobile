import type { ImageSourcePropType } from 'react-native';

/**
 * Fotos reais da loja (recortadas em 720×828). Para trocar ou acrescentar fotos, salve os arquivos em
 * assets/products como p{id}-{n}.jpg e atualize este mapa (ou use URLs: { uri: 'https://...' }).
 */
export const PRODUCT_IMAGES: Record<string, ImageSourcePropType[]> = {
  '1': [require('@/assets/products/p1-1.jpg'), require('@/assets/products/p1-2.jpg')],
  '2': [require('@/assets/products/p2-1.jpg'), require('@/assets/products/p2-2.jpg')],
  '3': [require('@/assets/products/p3-1.jpg'), require('@/assets/products/p3-2.jpg')],
  '4': [require('@/assets/products/p4-1.jpg'), require('@/assets/products/p4-2.jpg')],
  '5': [require('@/assets/products/p5-1.jpg'), require('@/assets/products/p5-2.jpg')],
  '6': [require('@/assets/products/p6-1.jpg'), require('@/assets/products/p6-2.jpg')],
  '7': [require('@/assets/products/p7-1.jpg'), require('@/assets/products/p7-2.jpg')],
  '8': [require('@/assets/products/p8-1.jpg'), require('@/assets/products/p8-2.jpg')],
  '9': [require('@/assets/products/p9-1.jpg'), require('@/assets/products/p9-2.jpg')],
  '10': [require('@/assets/products/p10-1.jpg'), require('@/assets/products/p10-2.jpg')],
  '11': [require('@/assets/products/p11-1.jpg'), require('@/assets/products/p11-2.jpg')],
  '12': [require('@/assets/products/p12-1.jpg'), require('@/assets/products/p12-2.jpg')],
  '13': [require('@/assets/products/p13-1.jpg'), require('@/assets/products/p13-2.jpg')],
  '14': [require('@/assets/products/p14-1.jpg'), require('@/assets/products/p14-2.jpg')],
  '15': [require('@/assets/products/p15-1.jpg'), require('@/assets/products/p15-2.jpg')],
  '16': [require('@/assets/products/p16-1.jpg'), require('@/assets/products/p16-2.jpg')],
  '17': [require('@/assets/products/p17-1.jpg'), require('@/assets/products/p17-2.jpg')],
  '18': [require('@/assets/products/p18-1.jpg'), require('@/assets/products/p18-2.jpg')],
  '19': [require('@/assets/products/p19-1.jpg'), require('@/assets/products/p19-2.jpg')],
  '20': [require('@/assets/products/p20-1.jpg'), require('@/assets/products/p20-2.jpg')],
  '21': [require('@/assets/products/p21-1.jpg'), require('@/assets/products/p21-2.jpg')],
};
