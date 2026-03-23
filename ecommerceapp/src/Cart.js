import React from 'react';
import './Cart.css';

function Cart({ cartItems, onRemoveFromCart }) {
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart-page">
            <h1>Cart Items</h1>
            {cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
            ) : (
                <>
                    <div className="cart-container">
                        {cartItems.map((item, index) => (
                            <div key={index} className="cart-item">
                                <img src={item.image} alt={item.title} className="cart-image" />
                                <div className="cart-details">
                                    <h3>{item.title}</h3>
                                    <p className="cart-price">Price: ${item.price}</p>
                                    <button onClick={() => onRemoveFromCart(index)} className="remove-btn">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total">
                        <h2>Total: ${totalPrice.toFixed(2)}</h2>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;
