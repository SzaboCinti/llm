import React from 'react';
import './Cart.css';

function Cart({ cartCount, onClick }) {
  return (
    <div className="cart-container" onClick={onClick}>
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{cartCount}</span>
    </div>
  );
}

export default Cart;
