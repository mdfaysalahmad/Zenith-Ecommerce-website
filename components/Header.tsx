
import React, { useContext } from 'react';
import { ThemeContext, CartContext } from '../App';

type HeaderProps = {
  navigateTo: (page: string) => void;
  toggleCart: () => void;
};

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
);

const ShoppingBagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

export const Header: React.FC<HeaderProps> = ({ navigateTo, toggleCart }) => {
  const themeContext = useContext(ThemeContext);
  const cartContext = useContext(CartContext);

  const cartItemCount = cartContext?.cart.reduce((count, item) => count + item.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-secondary bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 fill-current"><rect width="256" height="256" fill="none"></rect><path d="M211.4,203.8,171.8,240,128,56,84.2,240,44.6,203.8,128,16Z"></path><path d="M139.7,112,128,56l-11.7,56Z" opacity="0.2"></path><path d="M171.8,240,128,56,84.2,240l-15-13.3L128,16l58.8,210.7Z" opacity="0.2"></path></svg>
            <span className="font-bold text-lg">Zenith</span>
          </a>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} className="transition-colors hover:text-accent">Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('products'); }} className="transition-colors hover:text-accent">Shop</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('admin'); }} className="transition-colors hover:text-accent">Admin</a>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={toggleCart} className="relative rounded-full p-2 transition-colors hover:bg-secondary">
            <ShoppingBagIcon />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs leading-tight text-center pt-px">
                {cartItemCount}
              </span>
            )}
          </button>
          <button className="rounded-full p-2 transition-colors hover:bg-secondary">
            <UserIcon />
          </button>
          <button
            onClick={themeContext?.toggleTheme}
            className="rounded-full p-2 transition-colors hover:bg-secondary"
          >
            {themeContext?.theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  );
};
