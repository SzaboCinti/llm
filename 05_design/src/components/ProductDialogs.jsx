import React, { useState } from 'react';
import './ProductDialogs.css';

function ProductDialogs({ dialog, setDialog, selected, setSelected, products, setProducts }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    stock: '',
    price: '',
  });

  React.useEffect(() => {
    if (dialog === 'edit' && selected) {
      setForm({
        name: selected.name,
        description: selected.description,
        stock: selected.stock,
        price: selected.price,
      });
    } else if (dialog === 'add') {
      setForm({ name: '', description: '', stock: '', price: '' });
    }
  }, [dialog, selected]);

  if (!dialog) return null;

  // Add Product Dialog
  if (dialog === 'add') {
    return (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Add New Product</h2>
          <form
            onSubmit={e => {
              e.preventDefault();
              setProducts([
                ...products,
                {
                  id: products.length + 1,
                  name: form.name,
                  description: form.description,
                  stock: Number(form.stock),
                  price: Number(form.price),
                },
              ]);
              setDialog(null);
            }}
          >
            <label>Product Name</label>
            <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <label>Description</label>
            <textarea required value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <label>Stock</label>
            <input required type="number" min="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} />
            <label>Price ($)</label>
            <input required type="number" min="0" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
            <div className="dialog-actions">
              <button type="submit" className="add">Add Product</button>
              <button type="button" className="cancel" onClick={() => setDialog(null)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Edit Product Dialog
  if (dialog === 'edit' && selected) {
    return (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Edit Product</h2>
          <form
            onSubmit={e => {
              e.preventDefault();
              setProducts(products.map(p =>
                p.id === selected.id ? {
                  ...p,
                  name: form.name,
                  description: form.description,
                  stock: Number(form.stock),
                  price: Number(form.price),
                } : p
              ));
              setDialog(null);
            }}
          >
            <label>Product Name</label>
            <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <label>Description</label>
            <textarea required value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <label>Stock</label>
            <input required type="number" min="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} />
            <label>Price ($)</label>
            <input required type="number" min="0" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
            <div className="dialog-actions">
              <button type="submit" className="edit">Update Product</button>
              <button type="button" className="cancel" onClick={() => setDialog(null)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Delete Dialog
  if (dialog === 'delete' && selected) {
    return (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Delete Product</h2>
          <p>Are you sure you want to delete "{selected.name}"? This action cannot be undone.</p>
          <div className="dialog-actions">
            <button
              className="delete"
              onClick={() => {
                setProducts(products.filter(p => p.id !== selected.id));
                setDialog(null);
              }}
            >Delete Product</button>
            <button className="cancel" onClick={() => setDialog(null)}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  // Details Dialog
  if (dialog === 'details' && selected) {
    return (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Product Details</h2>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
          <div className="details-info">
            <span>Product ID: {selected.id}</span>
            <span>Stock: {selected.stock} units</span>
            <span>Price: ${selected.price.toFixed(2)}</span>
          </div>
          <div className="dialog-actions">
            <button className="close" onClick={() => setDialog(null)}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default ProductDialogs;
