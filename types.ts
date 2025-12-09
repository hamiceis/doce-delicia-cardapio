export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'bolos-tradicionais' | 'bolos-decorados' | 'doces-gourmet' | 'combos' | 'bebidas';
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  address: string;
  paymentMethod: 'pix' | 'cartao' | 'dinheiro';
  notes?: string;
}

export type CategoryDetails = {
  id: string;
  label: string;
};
