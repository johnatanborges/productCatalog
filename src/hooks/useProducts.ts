import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { api } from '../services/api';

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
        setLoading(true);
        const data = await api.getProducts();
        setProducts(data);
        setFilteredProducts(data);
        } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
        } finally {
        setLoading(false);
        }
    };


    return {
        products: filteredProducts,
        loading,
        error,
        refetch: loadProducts
    };
};