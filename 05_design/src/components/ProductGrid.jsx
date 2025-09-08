import React from 'react';
import './ProductGrid.css';

function ProductGrid({ products, onView, onEdit, onDelete, onAddToCart, loading }) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <div className="card" key={product.id}>
          <div className="card-header">
            <h4>{product.name}</h4>
          </div>
          <div className="card-desc">
            <p>{product.description}</p>
          </div>
          <div className="card-info">
            <span className="stock">Stock: {product.stock}</span>
            <span className="price">${product.price.toFixed(2)}</span>
          </div>
          <div className="card-actions">
            <button className="view" onClick={() => onView(product)}>View</button>
            <button className="edit" onClick={() => onEdit(product)}>Edit</button>
            <button className="delete" onClick={() => onDelete(product)}>Delete</button>
            <button className="add-to-cart" onClick={() => onAddToCart(product)} disabled={product.stock <= 0 || loading}>+
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
