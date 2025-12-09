import React from 'react';
import { ShoppingCart, Cake, MessageCircle } from 'lucide-react';
import { useCart } from '../store/useCartStore';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { itemsCount } = useCart();

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999', '_blank');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-stone-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-rose-500 to-rose-600 p-2.5 rounded-xl text-white shadow-lg shadow-rose-200 group-hover:shadow-rose-300 transition-all group-hover:scale-105">
            <Cake size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-stone-800 leading-none group-hover:text-rose-600 transition-colors">Doce Delícia</span>
            <span className="text-xs text-stone-500 font-medium hidden sm:block">Confeitaria Artesanal</span>
          </div>
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          <button 
            onClick={handleWhatsApp}
            className="flex items-center gap-2 text-sm font-bold text-green-700 bg-green-50 px-4 py-2.5 rounded-full border border-green-200 hover:bg-green-100 hover:border-green-300 transition-all active:scale-95"
          >
            <MessageCircle size={18} />
            <span className="hidden md:inline">Fazer Pedido</span>
          </button>

          <Link to="/cart" className="relative p-2.5 text-stone-600 hover:bg-stone-100 rounded-full transition-colors group">
            <ShoppingCart size={24} className="group-hover:text-rose-500 transition-colors" />
            {itemsCount > 0 && (
              <span className="absolute top-0 right-0 -mt-1 -mr-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-rose-500 rounded-full animate-in zoom-in shadow-sm border-2 border-white">
                {itemsCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;