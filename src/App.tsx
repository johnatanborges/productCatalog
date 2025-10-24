import { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import { ProductList } from './components/ProductList/ProductList';
import { Product } from './types/product';
import './App.css';

function App() {
  const { products, loading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Carregando produtos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">Erro: {error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Catálogo de Produtos</h1>
      </header>
      {
        <ProductList 
          products={products} 
          onProductClick={handleProductClick} 
        />
      }
    </div>
  );
}

export default App;