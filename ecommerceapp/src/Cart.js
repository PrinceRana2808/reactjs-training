import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, decreaseQuantity, addToCart, clearCart } from './redux/slices/cartSlice';
import './Cart.css';

function Cart() {
    const dispatch = useDispatch();
    const { items: cartItems, totalPrice, totalQuantity } = useSelector((state) => state.cart);

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const handleDecrease = (id) => {
        dispatch(decreaseQuantity(id));
    };

    const handleIncrease = (item) => {
        dispatch(addToCart(item));
    };

    const handleClearCart = () => {
        if (window.confirm('Are you sure you want to clear your cart?')) {
            dispatch(clearCart());
        }
    };

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>
                    <p>Your cart is empty</p>
                    <p className="empty-cart-subtitle">Start shopping to add items!</p>
                </div>
            ) : (
                <>
                    <div className="cart-header">
                        <p className="cart-count">You have {totalQuantity} item(s) in your cart</p>
                        <button onClick={handleClearCart} className="clear-cart-btn">
                            Clear Cart
                        </button>
                    </div>
                    <div className="cart-container">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.title} className="cart-image" />
                                <div className="cart-details">
                                    <h3>{item.title}</h3>
                                    <p className="cart-price">${item.price.toFixed(2)} each</p>
                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => handleDecrease(item.id)}
                                            className="quantity-btn"
                                        >
                                            -
                                        </button>
                                        <span className="quantity-display">{item.quantity}</span>
                                        <button
                                            onClick={() => handleIncrease(item)}
                                            className="quantity-btn"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="item-total">Subtotal: ${item.totalPrice.toFixed(2)}</p>
                                    <button onClick={() => handleRemove(item.id)} className="remove-btn">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total">
                        <div className="total-details">
                            <p className="total-items">Total Items: {totalQuantity}</p>
                            <h2>Total: ${totalPrice.toFixed(2)}</h2>
                        </div>
                        <button className="checkout-btn">
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;
