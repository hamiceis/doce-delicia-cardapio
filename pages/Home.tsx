import React from 'react';
import StatusBadge from '../components/StatusBadge';
import ProductCard from '../components/ProductCard';
import ShimmerButton from '../components/ui/ShimmerButton';
import { CATEGORIES, PRODUCTS } from '../data/menu';
import { Star, Clock, Truck, Award, ShoppingBag } from 'lucide-react';

const Home: React.FC = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-rose-50 to-white py-12 md:py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(251, 113, 133, 0.1) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(251, 113, 133, 0.1) 0%, transparent 20%)' }}>
        </div>
        
        <div className="container mx-auto px-4 flex flex-col items-center text-center relative z-10">
          <StatusBadge />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-stone-800 mt-8 mb-6 leading-tight tracking-tight">
            Momentos doces,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">memórias inesquecíveis.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-2xl mb-10 leading-relaxed">
            Bolos artesanais, doces gourmet e combos completos para sua festa. 
            Peça agora e receba o melhor sabor da cidade na sua casa.
          </p>
          
          <ShimmerButton onClick={scrollToMenu} className="text-lg">
            <ShoppingBag size={20} />
            Montar Meu Pedido
          </ShimmerButton>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-5xl">
            {[
              { icon: Clock, title: "Entrega Rápida", desc: "Seu pedido fresquinho em tempo recorde" },
              { icon: Award, title: "Qualidade Premium", desc: "Ingredientes selecionados e nobres" },
              { icon: Truck, title: "Delivery Seguro", desc: "Embalagens especiais para transporte" }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                <div className="bg-rose-100 p-3 rounded-xl mb-4 text-rose-500">
                  <feature.icon size={28} />
                </div>
                <h3 className="font-bold text-stone-800 text-lg mb-1">{feature.title}</h3>
                <p className="text-stone-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      <div id="menu-section" className="bg-stone-50 py-20">
        <div className="container mx-auto px-4 space-y-20">
          {CATEGORIES.map(category => {
            const items = PRODUCTS.filter(p => p.category === category.id);
            if (items.length === 0) return null;

            return (
              <section key={category.id} className="scroll-mt-28" id={category.id}>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-2xl md:text-4xl font-bold text-stone-800 tracking-tight">{category.label}</h2>
                  <div className="h-1 bg-stone-200 flex-grow rounded-full opacity-50"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {items.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Urgency Banner */}
      <section className="bg-gradient-to-r from-rose-600 to-rose-700 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ainda dá tempo de pedir hoje!</h2>
          <p className="text-rose-100 mb-8 text-lg max-w-xl mx-auto">Garanta a sobremesa do jantar ou o bolo da festa. Pedidos realizados até as 19h são enviados no mesmo dia.</p>
          <button onClick={scrollToMenu} className="bg-white text-rose-600 font-bold px-10 py-4 rounded-full hover:bg-stone-50 hover:scale-105 transition-all shadow-lg">
            Ver Cardápio
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-stone-800 mb-4">O que nossos clientes dizem</h2>
          <p className="text-center text-stone-500 mb-12 max-w-2xl mx-auto">Veja as fotos reais e depoimentos de quem já provou nossas delícias.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Mariana Silva", 
                text: "O melhor bolo de cenoura que já comi na vida! O brigadeiro é surreal de bom.", 
                rating: 5,
                img: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?auto=format&fit=crop&q=80&w=400" 
              },
              { 
                name: "Carlos Oliveira", 
                text: "Pedi o combo festa para o aniversário do meu filho e foi sucesso total. Recomendo muito!", 
                rating: 5,
                img: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&q=80&w=400"
              },
              { 
                name: "Fernanda Santos", 
                text: "Entrega super rápida e tudo veio muito bem embalado. Virei cliente fiel.", 
                rating: 5,
                img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=400"
              }
            ].map((t, i) => (
              <div key={i} className="flex flex-col bg-stone-50 rounded-2xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={t.img} alt={`Pedido de ${t.name}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-stone-600 mb-6 italic flex-grow">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-stone-200">
                     <div className="w-8 h-8 rounded-full bg-rose-200 flex items-center justify-center text-rose-600 font-bold text-xs">
                        {t.name.charAt(0)}
                     </div>
                     <p className="font-bold text-stone-800 text-sm">{t.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;