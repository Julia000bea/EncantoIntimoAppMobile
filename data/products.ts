import type { Category, Product, ProductColor } from '@/types';
import { PRODUCT_IMAGES } from './product-images';

/**
 * ATENÇÃO: catálogo de DEMONSTRAÇÃO.
 * Fotos reais enviadas pela loja. Preços, estoque e quantidade vendida são fictícios,
 * criados só para mostrar o app funcionando.
 * Quando a loja fornecer o catálogo real, substitua este arquivo (ou troque a função
 * `fetchProducts` em services/api.ts por uma chamada à API).
 */

export const CATEGORIES: Category[] = [
  { id: 'pijamas', name: 'Pijamas', icon: 'moon-outline' },
  { id: 'conjuntos', name: 'Conjuntos', icon: 'sparkles-outline' },
  { id: 'calcinhas', name: 'Calcinhas', icon: 'triangle-outline' },
  { id: 'lingeries', name: 'Lingeries', icon: 'heart-outline' },
];

export const COLORS: Record<string, ProductColor> = {
  preto: { name: 'Preto', hex: '#2B2420' },
  branco: { name: 'Branco', hex: '#F6F1EC' },
  cru: { name: 'Cru', hex: '#F2E4D8' },
  vermelho: { name: 'Vermelho', hex: '#B5202E' },
  pink: { name: 'Pink', hex: '#EE6FA3' },
  rosa: { name: 'Rosa', hex: '#F4C6D3' },
  salmao: { name: 'Salmão', hex: '#D9908A' },
  pessego: { name: 'Pêssego', hex: '#F1B5A5' },
  malva: { name: 'Malva', hex: '#B27A9A' },
  lilas: { name: 'Lilás', hex: '#B08FD6' },
  azul: { name: 'Azul', hex: '#AFC8EE' },
  marinho: { name: 'Azul-marinho', hex: '#26335E' },
  grafite: { name: 'Grafite', hex: '#5A5C60' },
  marrom: { name: 'Marrom', hex: '#4E2C22' },
};

const c = (...keys: string[]) => keys.map((k) => COLORS[k]);
const SIZES = ['P', 'M', 'G', 'GG'];

const RAW_PRODUCTS: Omit<Product, 'images'>[] = [
  { id: '1', name: 'Conjunto Renda Vermelho', category: 'conjuntos', price: 129.9, description: 'Conjunto de sutiã e calcinha em renda com detalhes de laço e argolas em coração, para momentos especiais.', sizes: SIZES, colors: c('vermelho', 'preto'), stock: 14, sold: 120, order: 1, tint: '#F1DCD8' },
  { id: '2', name: 'Conjunto Renda Preto', category: 'conjuntos', price: 139.9, description: 'Conjunto de sutiã com bojo e calcinha em renda preta, com laços de cetim e acabamento delicado.', sizes: SIZES, colors: c('preto'), stock: 9, sold: 64, order: 2, tint: '#E3C6C1' },
  { id: '3', name: 'Short Doll Lilás com Renda', category: 'lingeries', price: 119.9, oldPrice: 139.9, description: 'Short doll de alças ajustáveis com detalhes em renda e laço de cetim, em tecido leve e macio.', sizes: SIZES, colors: c('lilas'), stock: 10, sold: 58, order: 3, tint: '#E6DAF0' },
  { id: '4', name: 'Calcinha Renda Branca', category: 'calcinhas', price: 34.9, description: 'Calcinha de renda floral com babado, laços de cetim e cós macio.', sizes: SIZES, colors: c('branco'), stock: 40, sold: 150, order: 4, tint: '#F7EAE7' },
  { id: '5', name: 'Pijama Short Malva', category: 'pijamas', price: 189.9, description: 'Pijama curto de malha macia com alças finas, acabamento em contraste e cordão na cintura.', sizes: SIZES, colors: c('malva'), stock: 12, sold: 98, order: 5, tint: '#EBCFCB' },
  { id: '6', name: 'Calcinha Renda Pêssego', category: 'calcinhas', price: 34.9, description: 'Calcinha de renda branca com forro em tom pêssego, laços de cetim e lateral fina.', sizes: SIZES, colors: c('pessego'), stock: 35, sold: 110, order: 6, tint: '#F7E1DA' },
  { id: '7', name: 'Calcinha Renda Pink', category: 'calcinhas', price: 34.9, oldPrice: 44.9, description: 'Calcinha de renda em tom pink vibrante, com laços brancos e acabamento macio.', sizes: SIZES, colors: c('pink'), stock: 0, sold: 180, order: 7, tint: '#F9D3E1' },
  { id: '8', name: 'Calcinha Renda Vermelha', category: 'calcinhas', price: 34.9, description: 'Calcinha de renda francesa vermelha com laços de cetim e cós delicado.', sizes: SIZES, colors: c('vermelho'), stock: 28, sold: 92, order: 8, tint: '#F1D3D3' },
  { id: '9', name: 'Pijama Americano Poá Grafite', category: 'pijamas', price: 179.9, description: 'Pijama americano de malha macia com estampa de poá, gola com debrum rosa e botões.', sizes: SIZES, colors: c('grafite'), stock: 16, sold: 70, order: 9, tint: '#E4E4E6' },
  { id: '10', name: 'Pijama Regata Poá Marrom', category: 'pijamas', price: 149.9, description: 'Regata lisa com short estampado de poá, em malha macia e confortável.', sizes: SIZES, colors: c('marrom'), stock: 20, sold: 85, order: 10, tint: '#E9DAD3' },
  { id: '11', name: 'Pijama Corações Azul', category: 'pijamas', price: 149.9, oldPrice: 179.9, description: 'Pijama curto de malha macia com estampa de corações e cordão na cintura.', sizes: SIZES, colors: c('azul'), stock: 16, sold: 87, order: 11, tint: '#DDE8F7' },
  { id: '12', name: 'Pijama Regata Poá Marinho', category: 'pijamas', price: 149.9, description: 'Regata lisa com short estampado de poá, em malha macia e confortável.', sizes: SIZES, colors: c('marinho'), stock: 18, sold: 76, order: 12, tint: '#DADFEC' },
  { id: '13', name: 'Pijama Short Marinho', category: 'pijamas', price: 159.9, description: 'Pijama curto com alças finas, debrum branco e cordão na cintura.', sizes: SIZES, colors: c('marinho'), stock: 13, sold: 60, order: 13, tint: '#DADFEC' },
  { id: '14', name: 'Pijama Regata Corações Preto', category: 'pijamas', price: 149.9, oldPrice: 169.9, description: 'Regata lisa preta com short estampado de corações vermelhos.', sizes: SIZES, colors: c('preto'), stock: 22, sold: 80, order: 14, tint: '#E7E2E0' },
  { id: '15', name: 'Pijama Americano Corações Rosa', category: 'pijamas', price: 189.9, description: 'Pijama americano de manga curta, estampa de corações, gola e botões com acabamento branco.', sizes: SIZES, colors: c('rosa'), stock: 11, sold: 95, order: 15, tint: '#FBE6EC' },
  { id: '16', name: 'Pijama Short Chocolate', category: 'pijamas', price: 159.9, description: 'Pijama curto em tom chocolate com debrum creme e cordão na cintura.', sizes: SIZES, colors: c('marrom'), stock: 15, sold: 66, order: 16, tint: '#E9DAD3' },
  { id: '17', name: 'Pijama Americano Vaquinha', category: 'pijamas', price: 179.9, oldPrice: 199.9, description: 'Pijama americano de manga curta com estampa divertida de vaquinhas e debrum preto.', sizes: SIZES, colors: c('rosa'), stock: 9, sold: 102, order: 17, tint: '#FBE0EA' },
  { id: '18', name: 'Pijama Short Rosa Pink', category: 'pijamas', price: 159.9, description: 'Pijama curto de malha macia com alças finas, debrum branco e cordão na cintura.', sizes: SIZES, colors: c('pink'), stock: 17, sold: 73, order: 18, tint: '#F9D3E1' },
  { id: '19', name: 'Pijama Short Salmão', category: 'pijamas', price: 159.9, description: 'Pijama curto de malha macia com alças finas, debrum branco e cordão na cintura.', sizes: SIZES, colors: c('salmao'), stock: 14, sold: 55, order: 19, tint: '#F1D6D0' },
  { id: '20', name: 'Pijama Corações Cru', category: 'pijamas', price: 149.9, description: 'Pijama curto com estampa de corações rosa, alças com debrum e cordão na cintura.', sizes: SIZES, colors: c('cru'), stock: 19, sold: 68, order: 20, tint: '#F6EBE2' },
  { id: '21', name: 'Pijama Americano Orquídea', category: 'pijamas', price: 179.9, description: 'Pijama americano de manga curta com debrum claro e botões, em malha macia.', sizes: SIZES, colors: c('lilas'), stock: 12, sold: 49, order: 21, tint: '#EBD6EE' },
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((p) => ({ ...p, images: PRODUCT_IMAGES[p.id] }));

export const BANNER = {
  title: 'Nova coleção',
  subtitle: 'Renda, cetim e conforto em cada peça.',
  cta: 'Conhecer coleção',
};
