
import React, { useContext } from 'react';
import type { Product } from '../types';
import { CartContext } from '../App';
import { useToast } from '../hooks/useToast';

type ProductCardProps = {
  product: Product;
  navigateTo: (page: string, productId?: number) => void;
};

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-amber-400">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);


export const ProductCard: React.FC<ProductCardProps> = ({ product, navigateTo }) => {
  const cartContext = useContext(CartContext);
  const { addToast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    cartContext?.addToCart(product, 1);
    addToast({ title: "Added to Cart", description: `${product.name} is now in your cart.` });
  };
  
  const handleCardClick = () => {
    navigateTo(`product/${product.id}`, product.id);
  }

  return (
    <div onClick={handleCardClick} className="group relative border rounded-lg overflow-hidden bg-card text-card-foreground shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer">
      <div className="overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-60 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
        <h3 className="text-lg font-semibold mt-1 truncate group-hover:text-accent">{product.name}</h3>
        <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < Math.round(product.rating)} />
            ))}
          <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">({product.reviewCount})</span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <div>
            {product.salePrice ? (
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-destructive">${product.salePrice.toFixed(2)}</span>
                <span className="text-md font-medium text-gray-500 line-through">${product.price.toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
            )}
          </div>
        </div>
         <button
            onClick={handleAddToCart}
            className="mt-4 w-full bg-accent text-accent-foreground font-semibold py-2 px-4 rounded-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 dark:focus:ring-offset-background"
          >
            Add to Cart
          </button>
      </div>
       {product.salePrice && (
        <div className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
          SALE
        </div>
      )}
    </div>
  );
};
