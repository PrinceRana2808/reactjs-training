import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './redux/slices/productSlice';
import { addToCart } from './redux/slices/cartSlice';
import './Product.css';

function Product() {
    const dispatch = useDispatch();
    const { items: products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    if (loading) {
        return (
            <div className="products-page">
                <h1>Products</h1>
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="loading-text">Loading amazing products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="products-page">
                <h1>Products</h1>
                <div className="error-container">
                    <p className="error-message">❌ {error}</p>
                    <button onClick={() => dispatch(fetchProducts())} className="retry-btn">
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="products-page">
            <h1>Our Products</h1>
            <p className="products-subtitle">Discover our amazing collection</p>
            <div className="products-container">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <img src={product.image} alt={product.title} className="product-image" />
                        <h3 className="product-title">{product.title}</h3>
                        <p className="product-price">${product.price.toFixed(2)}</p>
                        <button onClick={() => handleAddToCart(product)} className="add-to-cart-btn">
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Product;
