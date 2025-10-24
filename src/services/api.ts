import { Product } from '../types/product';

const API_BASE_URL = 'http://localhost:3000';

export const api = {
    async getProducts(): Promise<Product[]> {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Erro ao buscar produtos');
        return response.json();
    },

    async getProduct(id: string): Promise<Product> {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Erro ao buscar produto');
        return response.json();
    },

    async searchProducts(query: string): Promise<Product[]> {
        const response = await fetch(`${API_BASE_URL}/products?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Erro ao buscar produtos');
        return response.json();
    }
};