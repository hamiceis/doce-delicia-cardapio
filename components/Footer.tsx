import React from 'react';
import { Instagram, Facebook, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-xl mb-4">Doce Delícia</h3>
          <p className="text-sm leading-relaxed">
            Transformando açúcar em afeto desde 2015. 
            Nossos produtos são feitos artesanalmente com os melhores ingredientes.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">Contato & Endereço</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="text-rose-500 shrink-0" />
              <span>Rua das Flores, 123 - Centro<br />São Paulo - SP</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={18} className="text-rose-500 shrink-0" />
              <span>Segunda a Sábado: 09h às 20h<br />Domingo: Fechado</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">Redes Sociais</h3>
          <div className="flex gap-4">
            <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-rose-500 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
        &copy; {new Date().getFullYear()} Doce Delícia. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
