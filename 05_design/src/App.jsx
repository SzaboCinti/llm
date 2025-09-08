import React, { useState } from 'react';
import './App.css';
import ProductGrid from './components/ProductGrid';
import ProductDialogs from './components/ProductDialogs';

const initialProducts = [
  {
    id: 1,
    name: 'Moisturizing Face Cream',
    description: 'Hydrating face cream with natural ingredients suitable for all skin types. Dermatologist tested and approved.',
    stock: 75,
    price: 24.99,
  },
  {
    id: 2,
    name: 'JavaScript: The Complete Guide',
    description: 'Comprehensive guide to modern JavaScript programming with practical examples and projects. Updated for 2024.',
    stock: 100,
    price: 39.99,
  },
  {
    id: 3,
    name: 'Yoga Mat Premium',
    description: 'Non-slip premium yoga mat with excellent grip and cushioning for all yoga practices. Eco-friendly materials.',
    stock: 30,
    price: 79.99,
  },
  {
    id: 4,
    name: 'Smart Coffee Maker',
    description: 'WiFi-enabled coffee maker with programmable settings and smartphone app control. Brew perfect coffee every time.',
    stock: 15,
    price: 149.99,
  },
  {
    id: 5,
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors. Made from 100% organic materials.',
    stock: 50,
    price: 29.99,
  },
  {
    id: 6,
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    stock: 25,
    price: 199.99,
  },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [dialog, setDialog] = useState(null); // 'add' | 'edit' | 'delete' | 'details'
  const [selected, setSelected] = useState(null);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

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
      />
      <ProductDialogs
        dialog={dialog}
        setDialog={setDialog}
        selected={selected}
        setSelected={setSelected}
        products={products}
        setProducts={setProducts}
      />
    </div>
  );
}

export default App;
