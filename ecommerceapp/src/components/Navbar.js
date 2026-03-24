import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.css';

function Navbar() {
    const cartItemsCount = useSelector((state) => state.cart.totalQuantity);

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <Link to="/"> React Store</Link>
            </div>
            <ul className="nav-menu">
                <li>
                    <Link to="/" className="nav-link">
                        <span className="nav-icon"></span>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/products" className="nav-link">
                        <span className="nav-icon"></span>
                        Products
                    </Link>
                </li>
                <li>
                    <Link to="/cart" className="nav-link">
                        <span className="nav-icon">🛒</span>
                        Cart
                        {cartItemsCount > 0 && (
                            <span className="cart-badge">{cartItemsCount}</span>
                        )}
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
