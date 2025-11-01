
import React, { useState, useEffect, useCallback } from 'react';
import { getProducts, getCategories } from '../services/api';
import type { Product, Category } from '../types';
import { ProductCard } from '../components/ProductCard';

type ProductListProps = {
  navigateTo: (page: string, productId?: number) => void;
};

const SkeletonCard = () => (
    <div className="border rounded-lg overflow-hidden bg-card animate-pulse">
      <div className="h-60 w-full bg-secondary"></div>
      <div className="p-4">
        <div className="h-4 bg-secondary rounded w-1/4"></div>
        <div className="h-6 bg-secondary rounded w-3/4 mt-2"></div>
        <div className="h-4 bg-secondary rounded w-1/2 mt-3"></div>
        <div className="h-8 bg-secondary rounded w-1/3 mt-3"></div>
      </div>
    </div>
);

export const ProductList: React.FC<ProductListProps> = ({ navigateTo }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    sortBy: 'rating',
    searchTerm: '',
  });

  const fetchProductsAndCategories = useCallback(async () => {
    setLoading(true);
    try {
        const [productsData, categoriesData] = await Promise.all([
            getProducts(filters.category, filters.sortBy as any, filters.searchTerm),
            getCategories()
        ]);
      setProducts(productsData);
      setCategories([{ id: 'all', name: 'All Categories' }, ...categoriesData]);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProductsAndCategories();
  }, [fetchProductsAndCategories]);
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({...prev, [name]: value}));
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">Our Collection</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Find the perfect items to complement your lifestyle.</p>
      </div>
      
      {/* Filters */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 rounded-lg border bg-secondary">
          <input
            type="text"
            name="searchTerm"
            value={filters.searchTerm}
            onChange={handleFilterChange}
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-md bg-background border border-primary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
          className="w-full px-4 py-2 rounded-md bg-background border border-primary focus:outline-none focus:ring-2 focus:ring-accent"
        >
          {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <select
          name="sortBy"
          value={filters.sortBy}
          onChange={handleFilterChange}
          className="w-full px-4 py-2 rounded-md bg-background border border-primary focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="rating">Sort by: Popularity</option>
          <option value="price-asc">Sort by: Price low to high</option>
          <option value="price-desc">Sort by: Price high to low</option>
        </select>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} navigateTo={navigateTo} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
            <h3 className="text-xl font-semibold">No products found</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};
