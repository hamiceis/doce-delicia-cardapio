# 🍰 Doce Delícia - Cardápio Online

Cardápio digital moderno e responsivo para confeitaria artesanal, com carrinho de compras e integração com WhatsApp para pedidos.

![Preview](https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=800&auto=format&fit=crop)

---

## 🚀 Tecnologias Utilizadas

### **Frontend**

- **[React](https://react.dev/)** `^19.2.0` - Biblioteca para construção de interfaces
- **[TypeScript](https://www.typescriptlang.org/)** `~5.8.2` - Superset JavaScript com tipagem estática
- **[Vite](https://vitejs.dev/)** `^6.2.0` - Build tool ultrarrápido para desenvolvimento

### **Roteamento**

- **[React Router DOM](https://reactrouter.com/)** `^7.10.0` - Navegação entre páginas (SPA)

### **Gerenciamento de Estado**

- **[Zustand](https://zustand-demo.pmnd.rs/)** `^5.0.9` - State management leve e performático

### **UI/UX**

- **[Lucide React](https://lucide.dev/)** `^0.555.0` - Biblioteca de ícones modernos
- **CSS Vanilla** - Estilização customizada sem frameworks

### **Ferramentas de Desenvolvimento**

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** `^5.0.0` - Plugin oficial do Vite para React
- **[@types/node](https://www.npmjs.com/package/@types/node)** `^22.14.0` - Tipagens TypeScript para Node.js

---

## 📦 Instalação e Execução

### **Pré-requisitos**

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm ou yarn

### **Passos**

1. **Clone o repositório:**

   ```bash
   git clone <url-do-repositorio>
   cd doce-delícia---cardápio-online
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento:**

   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   ```
   http://localhost:5173
   ```

---

## 🏗️ Build para Produção

Para gerar a versão otimizada para produção:

```bash
npm run build
```

Para visualizar a build localmente:

```bash
npm run preview
```

---

## 📂 Estrutura do Projeto

```
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes de interface (Toast, Buttons, etc.)
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── context/            # (Removido - migrado para Zustand)
├── data/               # Dados estáticos (menu, categorias)
├── pages/              # Páginas da aplicação
│   ├── Home.tsx
│   └── Cart.tsx
├── store/              # Zustand stores
│   └── useCartStore.ts
├── types.ts            # Definições de tipos TypeScript
├── App.tsx             # Componente raiz
└── index.tsx           # Entry point
```

---

## 🎯 Funcionalidades

- ✅ Catálogo de produtos por categorias
- ✅ Carrinho de compras com gerenciamento de estado (Zustand)
- ✅ Notificações visuais (Toast) ao adicionar itens
- ✅ Cálculo automático de totais e quantidades
- ✅ Formulário de checkout
- ✅ Integração com WhatsApp para envio de pedidos
- ✅ Design responsivo e moderno
- ✅ Animações e transições suaves

---

## 🛠️ Personalização

### **Alterar dados do menu:**

Edite o arquivo `data/menu.ts` para adicionar/remover produtos.

### **Configurar número do WhatsApp:**

Atualize o número em:

- `components/Header.tsx` (linha 10)
- `pages/Cart.tsx` (linha 43)

---

## 📄 Licença

Este projeto é de uso livre para fins educacionais e comerciais.

---

## 👨‍💻 Desenvolvido com

💜 Muito carinho e ☕ café!
