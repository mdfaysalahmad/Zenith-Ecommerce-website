
import React, { useState, useEffect } from 'react';
import { getFeaturedProducts, getTrendingProducts } from '../services/api';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

type HomeProps = {
  navigateTo: (page: string, productId?: number) => void;
};

const ProductSection: React.FC<{ title: string; products: Product[]; navigateTo: HomeProps['navigateTo']; }> = ({ title, products, navigateTo }) => (
    <div className="py-12">
        <h2 className="text-3xl font-bold tracking-tight text-center">{title}</h2>
        <div className="mt-8 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map(product => (
                <ProductCard key={product.id} product={product} navigateTo={navigateTo} />
            ))}
        </div>
    </div>
);


export const Home: React.FC<HomeProps> = ({ navigateTo }) => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const [featured, trending] = await Promise.all([
          getFeaturedProducts(),
          getTrendingProducts(),
        ]);
        setFeaturedProducts(featured);
        setTrendingProducts(trending);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative h-full container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Discover Your Style</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">Shop the latest trends and timeless classics. Quality and design delivered to your door.</p>
          <button onClick={() => navigateTo('products')} className="mt-8 bg-accent text-accent-foreground font-semibold py-3 px-8 rounded-md hover:bg-accent/90 transition-colors duration-300">
            Shop Now
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          <>
            <ProductSection title="Featured Products" products={featuredProducts} navigateTo={navigateTo} />
            <ProductSection title="Trending Now" products={trendingProducts} navigateTo={navigateTo} />
          </>
        )}
      </div>
    </div>
  );
};
