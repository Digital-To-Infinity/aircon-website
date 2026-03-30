import { useState } from 'react';
import ProductsHero from '../components/Products/ProductsHero';
import ProductsGrid from '../components/Products/ProductsGrid';
import { products } from '../data/products';

const Products = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProducts = activeFilter === 'All'
        ? products
        : products.filter(p => p.category === activeFilter);

    return (
        <div>
            <ProductsHero />

            <ProductsGrid
                products={filteredProducts}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
            />
        </div>
    );
};

export default Products;
