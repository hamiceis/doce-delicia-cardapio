import React from 'react';
import { CheckCircle, X } from 'lucide-react';
import { useCart } from '../../store/useCartStore';

const Toast: React.FC = () => {
  const { isToastOpen, toastMessage, closeToast } = useCart();

  if (!isToastOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-stone-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 pr-8 relative">
        <CheckCircle className="text-green-400" size={20} />
        <span className="text-sm font-medium">{toastMessage}</span>
        <button 
          onClick={closeToast}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
