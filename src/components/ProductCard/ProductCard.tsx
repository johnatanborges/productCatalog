import React from 'react';
import { Product } from '../../types/product';

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
}

const styles = {
    card: {
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        overflow: 'hidden' as const,
        cursor: 'pointer' as const,
        transition: 'transform 0.2s, box-shadow 0.2s',
        background: 'white',
    },
    image: {
        width: '100%',
        height: '200px',
        objectFit: 'cover' as const,
    },
    content: {
        padding: '16px',
    },
    name: {
        fontSize: '1.1rem',
        fontWeight: 600,
        margin: '0 0 8px 0',
        color: '#2d3748',
    },
    price: {
        fontSize: '1.25rem',
        fontWeight: 700,
        color: '#2b6cb0',
        margin: '0 0 8px 0',
    },
    category: {
        color: '#718096',
        margin: '0 0 4px 0',
        fontSize: '0.9rem',
    },
    store: {
        color: '#4a5568',
        margin: '0 0 8px 0',
        fontSize: '0.9rem',
    },
    status: {
        display: 'inline-block' as const,
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '0.8rem',
        fontWeight: 600,
    },
    available: {
        backgroundColor: '#c6f6d5',
        color: '#276749',
    },
    unavailable: {
        backgroundColor: '#fed7d7',
        color: '#c53030',
    },
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    const cardStyle = {
        ...styles.card,
        ...(isHovered && {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        }),
    };

    return (
        <div 
        style={cardStyle}
        onClick={() => onClick(product)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        >
        <img 
            src={product.images[0]} 
            alt={product.name}
            style={styles.image}
        />
        <div style={styles.content}>
            <h3 style={styles.name}>{product.name}</h3>
            <p style={styles.price}>R$ {product.price.toFixed(2)}</p>
            <p style={styles.category}>{product.category}</p>
            <p style={styles.store}>{product.store}</p>
            <span style={{
            ...styles.status,
            ...(product.status === 'available' ? styles.available : styles.unavailable),
            }}>
            {product.status === 'available' ? 'Disponível' : 'Indisponível'}
            </span>
        </div>
        </div>
    );
};