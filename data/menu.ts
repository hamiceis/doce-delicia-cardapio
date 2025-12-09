import { Product, CategoryDetails } from '../types';

export const CATEGORIES: CategoryDetails[] = [
  { id: 'combos', label: 'Combos de Festa' },
  { id: 'bolos-tradicionais', label: 'Bolos Tradicionais' },
  { id: 'bolos-decorados', label: 'Bolos Decorados' },
  { id: 'doces-gourmet', label: 'Doces Gourmet' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const PRODUCTS: Product[] = [
  // Combos
  {
    id: 'c1',
    name: 'Combo Festa Pequena',
    description: '1 Bolo de 2kg + 50 Doces variados. Ideal para reuniões íntimas.',
    price: 180.00,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=503&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'c2',
    name: 'Combo Festa Média',
    description: '1 Bolo de 3kg + 80 Doces variados. Perfeito para aniversários em família.',
    price: 260.00,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c3',
    name: 'Combo Infantil',
    description: 'Bolo temático + 100 Doces. A alegria completa da criançada.',
    price: 320.00,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1509474520651-53cf6a80536f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },

  // Bolos Tradicionais
  {
    id: 'bt1',
    name: 'Bolo de Chocolate (1kg)',
    description: 'Massa fofinha de chocolate com cobertura cremosa.',
    price: 55.00,
    category: 'bolos-tradicionais',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bt2',
    name: 'Bolo de Chocolate (2kg)',
    description: 'Massa fofinha de chocolate com cobertura cremosa, tamanho família.',
    price: 100.00,
    category: 'bolos-tradicionais',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bt3',
    name: 'Bolo de Ninho com Morango',
    description: 'Pão de ló leve, recheio de leite Ninho e pedaços de morango fresco.',
    price: 65.00,
    category: 'bolos-tradicionais',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bt4',
    name: 'Bolo de Cenoura com Brigadeiro',
    description: 'O clássico brasileiro com muita cobertura de brigadeiro.',
    price: 45.00,
    category: 'bolos-tradicionais',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bt5',
    name: 'Bolo Prestígio',
    description: 'Chocolate com recheio cremoso de coco.',
    price: 58.00,
    category: 'bolos-tradicionais',
    image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },

  // Bolos Decorados
  {
    id: 'bd1',
    name: 'Bolo Temático',
    description: 'Personalizado com o tema da sua festa (informar tema no final).',
    price: 120.00,
    category: 'bolos-decorados',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bd2',
    name: 'Naked Cake',
    description: 'Bolo rústico e elegante com frutas e flores comestíveis.',
    price: 140.00,
    category: 'bolos-decorados',
    image: 'https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bd3',
    name: 'Personalizado com Foto',
    description: 'Bolo com papel de arroz impresso em alta qualidade.',
    price: 110.00,
    category: 'bolos-decorados',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800'
  },

  // Doces Gourmet
  {
    id: 'dg1',
    name: 'Brigadeiro Tradicional',
    description: 'O verdadeiro brigadeiro com chocolate nobre. (Unidade)',
    price: 3.50,
    category: 'doces-gourmet',
    image: 'https://images.unsplash.com/photo-1702982852429-e0d0b27eb990?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'dg2',
    name: 'Brigadeiro de Ninho',
    description: 'Delicioso brigadeiro de leite em pó. (Unidade)',
    price: 3.50,
    category: 'doces-gourmet',
    image: 'https://images.unsplash.com/photo-1647532197692-ad9f2ecae422?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
   {
    id: 'dg_belga',
    name: 'Brigadeiro Belga',
    description: 'Feito com autêntico chocolate belga Callebaut. (Unidade)',
    price: 4.50,
    category: 'doces-gourmet',
    image: 'https://plus.unsplash.com/premium_photo-1667115430098-0b4ab3c3b789?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'dg3',
    name: 'Beijinho',
    description: 'Coco fresco e leite condensado. (Unidade)',
    price: 3.00,
    category: 'doces-gourmet',
    image: 'https://plus.unsplash.com/premium_photo-1667115431401-bfe2a060cadb?auto=format&fit=crop&q=80&w=800'
  },
   {
    id: 'dg_caju',
    name: 'Cajuzinho',
    description: 'O clássico de amendoim com açúcar. (Unidade)',
    price: 3.00,
    category: 'doces-gourmet',
    image: 'https://plus.unsplash.com/premium_photo-1681826556687-77d165d066f9?q=80&w=832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'dg4',
    name: 'Brownie',
    description: 'Pedaço generoso de brownie molhadinho e com casquinha crocante.',
    price: 8.00,
    category: 'doces-gourmet',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dg5',
    name: 'Mini Churros',
    description: 'Recheado com doce de leite. (Porção com 6)',
    price: 12.00,
    category: 'doces-gourmet',
    image: 'https://plus.unsplash.com/premium_photo-1713687789756-b38c7870eef6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },

  // Bebidas
  {
    id: 'beb1',
    name: 'Coca-Cola 2L',
    description: 'Refrigerante gelado.',
    price: 12.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'beb2',
    name: 'Guaraná Antarctica 2L',
    description: 'Refrigerante gelado.',
    price: 10.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&q=80&w=800'
  },
   {
    id: 'beb3',
    name: 'Suco Natural Laranja 1L',
    description: 'Suco da fruta fresquinho.',
    price: 15.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
];