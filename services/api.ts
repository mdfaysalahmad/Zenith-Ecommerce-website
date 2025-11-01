
import type { Product, Order, User, Category } from '../types';
import { MOCK_PRODUCTS, MOCK_ORDERS, MOCK_USERS, MOCK_CATEGORIES } from '../data/mockData';

const API_LATENCY = 500; // ms

// Helper to simulate network delay
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getProducts = async (
  category?: string,
  sortBy?: 'price-asc' | 'price-desc' | 'rating',
  searchTerm?: string
): Promise<Product[]> => {
  await sleep(API_LATENCY);
  let products = [...MOCK_PRODUCTS];

  if (category && category !== 'all') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (searchTerm) {
    products = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }

  if (sortBy) {
    if (sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }
  }

  return products;
};

export const getProductById = async (id: number): Promise<Product | undefined> => {
  await sleep(API_LATENCY);
  return MOCK_PRODUCTS.find(p => p.id === id);
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  await sleep(API_LATENCY);
  return MOCK_PRODUCTS.filter(p => p.isFeatured);
};

export const getTrendingProducts = async (): Promise<Product[]> => {
    await sleep(API_LATENCY);
    return MOCK_PRODUCTS.filter(p => p.isTrending);
};

export const getCategories = async (): Promise<Category[]> => {
    await sleep(API_LATENCY / 2);
    return MOCK_CATEGORIES;
}

export const submitOrder = async (orderData: Omit<Order, 'id' | 'date'>): Promise<Order> => {
    await sleep(API_LATENCY * 2);
    if (Math.random() > 0.9) { // Simulate a random failure
        throw new Error("Payment failed. Please try again.");
    }
    const newOrder: Order = {
        ...orderData,
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
    };
    console.log("Order submitted:", newOrder);
    return newOrder;
}

export const login = async (email: string, pass: string): Promise<User> => {
    await sleep(API_LATENCY);
    const user = MOCK_USERS.find(u => u.email === email);
    if (user) { // In a real app, you'd check a hashed password
        return user;
    }
    throw new Error("Invalid credentials");
}
