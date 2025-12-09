import { create } from "zustand";
import { CartItem, Product } from "../types";

// Interface que define o formato do Estado do Carrinho
interface CartState {
  items: CartItem[]; // Array com os itens do carrinho
  isToastOpen: boolean; // Controla se o aviso (toast) está visível
  toastMessage: string; // Mensagem do aviso

  // Ações (Métodos para manipular o estado)
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  closeToast: () => void;
}

// Criação da Store do Zustand
// 'set' é a função usada para atualizar o estado
export const useCartStore = create<CartState>((set) => ({
  // Estado Inicial
  items: [],
  isToastOpen: false,
  toastMessage: "",

  // Ação: Adicionar ao Carrinho
  addToCart: (product, quantity) =>
    set((state) => {
      // Verifica se o produto já está no carrinho
      const existing = state.items.find((item) => item.id === product.id);
      let newItems;

      if (existing) {
        // Se já existe, atualizamos a quantidade somando a atual com a nova
        newItems = state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Se não existe, adicionamos como um novo item no array
        newItems = [...state.items, { ...product, quantity }];
      }

      // Retorna o novo estado com os itens atualizados e abre o toast
      return {
        items: newItems,
        toastMessage: `"${product.name}" adicionado ao carrinho!`,
        isToastOpen: true,
      };
    }),

  // Ação: Remover do Carrinho
  removeFromCart: (productId) =>
    set((state) => ({
      // Filtra o array removendo o item com o ID correspondente
      items: state.items.filter((item) => item.id !== productId),
    })),

  // Ação: Atualizar Quantidade (+1 ou -1)
  updateQuantity: (productId, delta) =>
    set((state) => ({
      items: state.items.map((item) => {
        if (item.id === productId) {
          // Math.max(1, ...) impede que a quantidade seja menor que 1
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }),
    })),

  // Ação: Limpar Carrinho (reseta o array de items)
  clearCart: () => set({ items: [] }),

  // Ação: Fechar o Toast
  closeToast: () => set({ isToastOpen: false }),
}));

// Hook personalizado para facilitar o uso nos componentes e manter compatibilidade
// Também calcula valores derivados (Total e Contagem) automaticamente
export const useCart = () => {
  const store = useCartStore();

  // Cálculos derivados executados a cada renderização que usa esse hook
  // Total em dinheiro
  const cartTotal = store.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  // Total de itens
  const itemsCount = store.items.reduce((acc, item) => acc + item.quantity, 0);

  return {
    ...store,
    cartTotal,
    itemsCount,
  };
};
