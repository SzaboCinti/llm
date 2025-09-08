import React, { useState, useEffect } from 'react';
import './App.css';
import ProductGrid from './components/ProductGrid';
import ProductDialogs from './components/ProductDialogs';
import Cart from './components/Cart';


const API_URL = 'http://localhost:8000';



function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [dialog, setDialog] = useState(null); // 'add' | 'edit' | 'delete' | 'details'
  const [selected, setSelected] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    fetch(`${API_URL}/products/`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Fetch cart count from backend
  const fetchCartCount = () => {
    fetch(`${API_URL}/cart/count`)
      .then(res => res.json())
      .then(data => setCartCount(data.count));
  };
  useEffect(() => {
    fetchCartCount();
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Add to cart handler (calls backend)
  const handleAddToCart = async (product) => {
    if (product.stock <= 0) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: product.id, count: 1 })
      });
      if (!res.ok) {
        alert('Could not add to cart: ' + (await res.text()));
        setLoading(false);
        return;
      }
      const data = await res.json();
      setCartCount(data.count);
      // Update product stock from backend
      fetch(`${API_URL}/products/${product.id}`)
        .then(r => r.json())
        .then(updated => setProducts(ps => ps.map(p => p.id === product.id ? updated : p)));
    } catch (e) {
      alert('Error adding to cart');
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1 className="title">Product Management</h1>
      <div className="actions">
        <input
          className="search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="add-btn" onClick={() => setDialog('add')}>
          Add Product
        </button>
      </div>
      <ProductGrid
        products={filteredProducts}
        onView={product => { setSelected(product); setDialog('details'); }}
        onEdit={product => { setSelected(product); setDialog('edit'); }}
        onDelete={product => { setSelected(product); setDialog('delete'); }}
        onAddToCart={handleAddToCart}
        loading={loading}
      />
      <ProductDialogs
        dialog={dialog}
        setDialog={setDialog}
        selected={selected}
        setSelected={setSelected}
        products={products}
        setProducts={setProducts}
      />
      <Cart cartCount={cartCount} onClick={() => {}} />
    </div>
  );
}

export default App;
