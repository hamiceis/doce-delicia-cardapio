import React, { useState } from 'react';
import { Product } from '../types';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../store/useCartStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(q => q + 1);
  const handleDecrement = () => setQuantity(q => Math.max(1, q - 1));

  const handleAdd = () => {
    addToCart(product, quantity);
    setQuantity(1); // Reset to 1 after adding
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden flex flex-col hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden bg-stone-100">
        <div className="absolute inset-0 bg-stone-200 animate-pulse" />
        <img 
          src={product.image} 
          alt={product.name} 
          className="relative w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-stone-800 mb-1 leading-tight group-hover:text-rose-600 transition-colors">{product.name}</h3>
        <p className="text-stone-500 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">{product.description}</p>
        
        <div className="flex items-end justify-between mt-auto pt-4 border-t border-stone-50 gap-4">
          <div className="flex flex-col">
             <span className="text-xs text-stone-400 font-medium mb-0.5">Preço</span>
             <span className="font-bold text-rose-600 text-xl">
               R$ {product.price.toFixed(2).replace('.', ',')}
             </span>
          </div>
          
          <div className="flex flex-col items-end gap-3 w-full max-w-[140px]">
            <div className="flex items-center justify-between w-full bg-stone-50 rounded-lg p-1 border border-stone-100">
              <button 
                onClick={handleDecrement}
                className="w-8 h-7 flex items-center justify-center bg-white rounded shadow-sm text-stone-600 hover:text-rose-500 active:scale-95 transition-all disabled:opacity-50"
                aria-label="Diminuir quantidade"
                disabled={quantity <= 1}
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-stone-800 w-6 text-center">{quantity}</span>
              <button 
                onClick={handleIncrement}
                className="w-8 h-7 flex items-center justify-center bg-white rounded shadow-sm text-stone-600 hover:text-rose-500 active:scale-95 transition-all"
                aria-label="Aumentar quantidade"
              >
                <Plus size={14} />
              </button>
            </div>
            
            <button 
              onClick={handleAdd}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-rose-500 active:scale-95 transition-all shadow-md hover:shadow-rose-200"
            >
              <ShoppingBag size={16} />
              Adicionar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;