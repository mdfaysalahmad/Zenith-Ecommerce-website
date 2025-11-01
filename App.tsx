
import React, { useState, useEffect, useMemo, createContext } from 'react';
import { Home } from './pages/Home';
import { ProductList } from './pages/ProductList';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { AdminDashboard } from './pages/AdminDashboard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { ToastContainer } from './components/Toast';
import type { CartItem, Product } from './types';

// THEME CONTEXT
type Theme = 'light' | 'dark';
type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// CART CONTEXT
type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
};
export const CartContext = createContext<CartContextType | undefined>(undefined);

// APP COMPONENT
const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme | null;
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = 'hsl(222.2 84% 4.9%)';
      document.body.style.color = 'hsl(210 40% 98%)';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = 'hsl(0 0% 100%)';
      document.body.style.color = 'hsl(222.2 47.4% 11.2%)';
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  // Cart Logic
  const addToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    setIsCartOpen(true);
  };
  
  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };
  
  const clearCart = () => setCart([]);
  
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartValue = useMemo(() => ({
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal
  }), [cart, cartTotal]);
  
  const navigateTo = (page: string, productId?: number) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    } else {
      setSelectedProductId(null);
    }
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage.startsWith('product/')) {
       const id = parseInt(currentPage.split('/')[1]);
       return <ProductDetail productId={id} navigateTo={navigateTo} />;
    }
    switch (currentPage) {
      case 'home':
        return <Home navigateTo={navigateTo} />;
      case 'products':
        return <ProductList navigateTo={navigateTo} />;
      case 'checkout':
        return <Checkout navigateTo={navigateTo} />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Home navigateTo={navigateTo} />;
    }
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <CartContext.Provider value={cartValue}>
        <div className="flex flex-col min-h-screen bg-background text-foreground">
          <Header navigateTo={navigateTo} toggleCart={() => setIsCartOpen(!isCartOpen)} />
          <main className="flex-grow">
            {renderPage()}
          </main>
          <Footer />
          <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} navigateTo={navigateTo} />
          <ToastContainer />
        </div>
      </CartContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
