
import React, { useContext, useEffect, useRef } from 'react';
import { CartContext } from '../App';
import type { CartItem } from '../types';

type CartSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  navigateTo: (page: string) => void;
};

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
);

const CartItemView: React.FC<{ item: CartItem }> = ({ item }) => {
  const cartContext = useContext(CartContext);

  return (
    <li className="flex py-6">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-secondary">
        <img src={item.product.imageUrl} alt={item.product.name} className="h-full w-full object-cover object-center" />
      </div>
      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium">
            <h3>{item.product.name}</h3>
            <p className="ml-4">${(item.product.price * item.quantity).toFixed(2)}</p>
          </div>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.product.category}</p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-secondary rounded-md">
             <button onClick={() => cartContext?.updateQuantity(item.product.id, Math.max(1, item.quantity - 1))} className="px-2 py-1">-</button>
             <p className="w-8 text-center">{item.quantity}</p>
             <button onClick={() => cartContext?.updateQuantity(item.product.id, item.quantity + 1)} className="px-2 py-1">+</button>
          </div>
          <div className="flex">
            <button onClick={() => cartContext?.removeFromCart(item.product.id)} type="button" className="font-medium text-accent hover:text-accent/80 flex items-center space-x-1">
                <TrashIcon />
                <span>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
};

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, navigateTo }) => {
  const cartContext = useContext(CartContext);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleCheckout = () => {
    onClose();
    navigateTo('checkout');
  };

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
      <div ref={sidebarRef} className={`fixed top-0 right-0 h-full w-full max-w-md bg-background shadow-xl z-50 transform transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col overflow-y-scroll">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-medium">Shopping cart</h2>
              <div className="ml-3 flex h-7 items-center">
                <button type="button" className="-m-2 p-2 text-gray-400 hover:text-gray-500" onClick={onClose}>
                  <XIcon />
                </button>
              </div>
            </div>
            <div className="mt-8">
              <div className="flow-root">
                {cartContext && cartContext.cart.length > 0 ? (
                  <ul role="list" className="-my-6 divide-y divide-secondary">
                    {cartContext.cart.map(item => (
                      <CartItemView key={item.product.id} item={item} />
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-12">
                      <p className="text-gray-500 dark:text-gray-400">Your cart is empty.</p>
                      <button onClick={() => { onClose(); navigateTo('products'); }} className="mt-4 bg-accent text-accent-foreground font-semibold py-2 px-4 rounded-md hover:bg-accent/90">
                        Start Shopping
                      </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          {cartContext && cartContext.cart.length > 0 && (
            <div className="border-t border-secondary px-4 py-6 sm:px-6">
              <div className="flex justify-between text-base font-medium">
                <p>Subtotal</p>
                <p>${cartContext.cartTotal.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Shipping and taxes calculated at checkout.</p>
              <div className="mt-6">
                <button onClick={handleCheckout} className="w-full flex items-center justify-center rounded-md border border-transparent bg-accent px-6 py-3 text-base font-medium text-accent-foreground shadow-sm hover:bg-accent/90">
                  Checkout
                </button>
              </div>
              <div className="mt-6 flex justify-center text-center text-sm text-gray-500 dark:text-gray-400">
                <p>
                  or{' '}
                  <button type="button" className="font-medium text-accent hover:text-accent/80" onClick={() => { onClose(); navigateTo('products'); }}>
                    Continue Shopping<span aria-hidden="true"> &rarr;</span>
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
