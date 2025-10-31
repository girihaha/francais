import { useState } from 'react';
import HomePage from './pages/HomePage';
import BrandsPage from './pages/BrandsPage';
import CollectionsPage from './pages/CollectionsPage';
import HeritagePage from './pages/HeritagePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { Product } from './data/products';

type Page = 'home' | 'brands' | 'collections' | 'heritage' | 'product';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page !== 'product') {
      setSelectedProduct(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClose = () => {
    setCurrentPage('collections');
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'brands' && <BrandsPage onNavigate={handleNavigate} />}
      {currentPage === 'collections' && (
        <CollectionsPage
          onNavigate={handleNavigate}
          onProductSelect={handleProductSelect}
        />
      )}
      {currentPage === 'heritage' && <HeritagePage onNavigate={handleNavigate} />}
      {currentPage === 'product' && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          onNavigate={handleNavigate}
          onClose={handleProductClose}
        />
      )}
    </>
  );
}

export default App;
