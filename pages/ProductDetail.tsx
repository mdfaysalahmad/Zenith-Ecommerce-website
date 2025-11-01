
import React, { useState, useEffect, useContext } from 'react';
import { getProductById } from '../services/api';
import type { Product } from '../types';
import { CartContext } from '../App';
import { useToast } from '../hooks/useToast';

type ProductDetailProps = {
  productId: number;
  navigateTo: (page: string) => void;
};

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-amber-400">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const SkeletonDetail = () => (
    <div className="grid md:grid-cols-2 gap-12 animate-pulse">
        <div>
            <div className="w-full h-[400px] md:h-[500px] bg-secondary rounded-lg"></div>
            <div className="mt-4 grid grid-cols-4 gap-4">
                <div className="w-full h-24 bg-secondary rounded"></div>
                <div className="w-full h-24 bg-secondary rounded"></div>
                <div className="w-full h-24 bg-secondary rounded"></div>
            </div>
        </div>
        <div>
            <div className="h-6 w-1/4 bg-secondary rounded"></div>
            <div className="h-10 w-3/4 bg-secondary rounded mt-4"></div>
            <div className="h-6 w-1/2 bg-secondary rounded mt-4"></div>
            <div className="h-8 w-1/3 bg-secondary rounded mt-6"></div>
            <div className="h-20 w-full bg-secondary rounded mt-6"></div>
            <div className="h-12 w-full bg-secondary rounded mt-6"></div>
        </div>
    </div>
);


export const ProductDetail: React.FC<ProductDetailProps> = ({ productId, navigateTo }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const cartContext = useContext(CartContext);
  const { addToast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const productData = await getProductById(productId);
        if (productData) {
          setProduct(productData);
        } else {
          // Handle product not found
          navigateTo('products');
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId, navigateTo]);

  const handleAddToCart = () => {
    if (product) {
      cartContext?.addToCart(product, quantity);
      addToast({ title: "Added to Cart", description: `${quantity} x ${product.name} added.` });
    }
  };

  if (loading) {
    return <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12"><SkeletonDetail /></div>;
  }
  
  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
            <div className="border rounded-lg overflow-hidden mb-4">
                <img src={product.images[activeImage]} alt={`${product.name} view ${activeImage + 1}`} className="w-full h-auto object-cover aspect-square"/>
            </div>
            <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                    <div key={index} onClick={() => setActiveImage(index)} className={`border rounded-lg overflow-hidden cursor-pointer ${activeImage === index ? 'ring-2 ring-accent' : ''}`}>
                        <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-auto object-cover aspect-square"/>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Product Info */}
        <div>
          <p className="text-sm font-medium text-accent">{product.category}</p>
          <h1 className="text-4xl font-extrabold tracking-tight mt-2">{product.name}</h1>
          <div className="mt-4 flex items-center">
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < Math.round(product.rating)} />
                ))}
            </div>
            <p className="ml-2 text-sm text-gray-500 dark:text-gray-400">{product.rating} ({product.reviewCount} reviews)</p>
          </div>
          <div className="mt-6">
             {product.salePrice ? (
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-destructive">${product.salePrice.toFixed(2)}</span>
                <span className="text-2xl font-medium text-gray-500 line-through">${product.price.toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
            )}
          </div>
          <p className="mt-6 text-base text-gray-600 dark:text-gray-300">{product.description}</p>
          
          <div className="mt-8">
              <div className="flex items-center space-x-4">
                  <p className="font-semibold">Quantity:</p>
                   <div className="flex items-center border border-secondary rounded-md">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2">-</button>
                        <p className="w-12 text-center font-semibold">{quantity}</p>
                        <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2">+</button>
                    </div>
              </div>
          </div>

          <button onClick={handleAddToCart} className="mt-8 w-full bg-accent text-accent-foreground font-semibold py-3 px-8 rounded-md hover:bg-accent/90 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 dark:focus:ring-offset-background">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
