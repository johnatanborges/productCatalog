import { useState } from 'react';
import { Product } from '../../types/product';
import { ProductCard } from '../ProductCard/ProductCard';

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '20px',
    },
    resultsCount: {
        marginBottom: '16px',
        color: '#4a5568',
        fontSize: '0.9rem',
    },
    empty: {
        textAlign: 'center' as const,
        padding: '40px',
        color: '#718096',
        fontSize: '1.1rem',
    },
};

interface ProductListProps {
    products: Product[];
    onProductClick: (product: Product) => void;
}

const ITEMS_PER_PAGE = 10;

export const ProductList: React.FC<ProductListProps> = ({ 
    products, 
    onProductClick 
    }) => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    if (products.length === 0) {
        return (
        <div style={styles.empty}>
            Nenhum produto encontrado com os filtros selecionados.
        </div>
        );
    }

    return (
        <div>
        <div style={styles.resultsCount}>
            {products.length} resultado{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
        </div>
        
        <div style={styles.grid}>
            {paginatedProducts.map(product => (
            <ProductCard
                key={product.id}
                product={product}
                onClick={onProductClick}
            />
            ))}
        </div>

        </div>
    );
};
