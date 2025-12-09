import React, { useState } from 'react';
import { useCart } from '../store/useCartStore';
import { Trash2, Plus, Minus, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OrderDetails } from '../types';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '',
    address: '',
    paymentMethod: 'pix',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setOrderDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    // Format Message
    let message = `*Novo Pedido - Doce Delícia*%0A`;
    message += `---------------------------%0A`;
    
    items.forEach(item => {
      const totalItem = (item.price * item.quantity).toFixed(2).replace('.', ',');
      message += `${item.quantity}x ${item.name} - R$ ${totalItem}%0A`;
    });
    
    message += `---------------------------%0A`;
    message += `*Total: R$ ${cartTotal.toFixed(2).replace('.', ',')}*%0A`;
    message += `---------------------------%0A`;
    message += `*Cliente:* ${orderDetails.customerName}%0A`;
    message += `*Endereço:* ${orderDetails.address}%0A`;
    message += `*Pagamento:* ${orderDetails.paymentMethod.toUpperCase()}%0A`;
    if (orderDetails.notes) {
      message += `*Observações:* ${orderDetails.notes}%0A`;
    }

    const phoneNumber = '5511999999999'; // Replace with real number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    // Optional: clearCart(); // Depends on business logic if we want to clear immediately
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="bg-stone-100 p-6 rounded-full mb-6">
          <Trash2 size={48} className="text-stone-400" />
        </div>
        <h2 className="text-2xl font-bold text-stone-800 mb-2">Seu carrinho está vazio</h2>
        <p className="text-stone-500 mb-8">Parece que você ainda não escolheu seus doces favoritos.</p>
        <Link 
          to="/" 
          className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full hover:bg-rose-600 transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Voltar ao Cardápio
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-rose-500 mb-8 transition-colors">
        <ArrowLeft size={20} />
        Continuar comprando
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Items List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
            Seu Pedido
            <span className="text-sm font-normal text-stone-500 bg-stone-100 px-2 py-1 rounded-full">
              {items.length} itens
            </span>
          </h2>
          
          <div className="bg-white rounded-xl shadow-sm border border-stone-100 divide-y divide-stone-100">
            {items.map(item => (
              <div key={item.id} className="p-4 flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-stone-100" />
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-stone-800 line-clamp-1">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                      title="Remover item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <span className="font-medium text-rose-600">
                      R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                    </span>
                    
                    <div className="flex items-center bg-stone-100 rounded-lg p-1 h-8">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-stone-600 h-full flex items-center"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-stone-600 h-full flex items-center"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center bg-stone-50 p-4 rounded-xl">
            <span className="text-stone-600 font-medium">Total do Pedido</span>
            <span className="text-2xl font-bold text-rose-600">
              R$ {cartTotal.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-stone-100 h-fit sticky top-24">
          <h2 className="text-xl font-bold text-stone-800 mb-6">Finalizar Pedido</h2>
          
          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Seu Nome</label>
              <input 
                type="text" 
                name="customerName"
                required
                value={orderDetails.customerName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                placeholder="Como devemos te chamar?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Endereço de Entrega</label>
              <input 
                type="text" 
                name="address"
                required
                value={orderDetails.address}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                placeholder="Rua, Número, Bairro, Complemento"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Forma de Pagamento</label>
              <select 
                name="paymentMethod"
                value={orderDetails.paymentMethod}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all bg-white"
              >
                <option value="pix">PIX (Chave enviada no Zap)</option>
                <option value="cartao">Cartão (Maquininha na entrega)</option>
                <option value="dinheiro">Dinheiro (Informar troco)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Observações (Opcional)</label>
              <textarea 
                name="notes"
                value={orderDetails.notes}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all resize-none"
                placeholder="Ex: Tema do bolo, alergias, ponto de referência..."
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-green-500 text-white font-bold py-4 rounded-xl hover:bg-green-600 transition-colors shadow-lg shadow-green-200 flex items-center justify-center gap-2 mt-4"
            >
              <Send size={20} />
              Enviar Pedido no WhatsApp
            </button>
            <p className="text-xs text-center text-stone-400 mt-2">
              Ao clicar, você será redirecionado para o WhatsApp com o resumo do seu pedido.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Cart;
