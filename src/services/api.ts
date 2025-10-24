import type { Product } from '../types/product';

const API_BASE_URL = '/api';

export const productService = {
    async getAllProducts(): Promise<Product[]> {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json();
    },

    async getProductById(id: string): Promise<Product> {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        return response.json();
    },

    async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
        const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error('Failed to create product');
        return response.json();
    },

    async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error('Failed to update product');
        return response.json();
    },

    async deleteProduct(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete product');
    },

    async searchProducts(query: string): Promise<Product[]> {
        const response = await fetch(`${API_BASE_URL}/products?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Failed to search products');
        return response.json();
    },
};