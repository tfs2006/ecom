import React, { useState } from 'react';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const fetchProducts = async () => {
    if (!url) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Use environment variable for API URL
      const response = await fetch(`${process.env.REACT_APP_API_URL || ''}/api/products?domain=${new URL(url).hostname}`);
      
      if (!response.ok) throw new Error('Failed to fetch products');
      
      const data = await response.json();
      setProducts(data.products || []);
    } catch (err) {
      setError('Error fetching products. Please check the URL and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleLiveStatus = (id) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, isLive: !product.isLive } : product
    ));
  };

  const filteredProducts = products.filter(product => {
    if (filter === 'live') return product.isLive;
    if (filter === 'draft') return !product.isLive;
    return true;
  });

  return (
    <div className="app">
      <div className="header">
        <h1>🛍️ Product Preview Dashboard</h1>
        <p>Check backend products before they go live</p>
      </div>

      <div className="url-input">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter website URL (e.g., https://example.com)"
        />
        <button onClick={fetchProducts} disabled={loading}>
          {loading ? 'Loading...' : 'Preview Products'}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {products.length > 0 && (
        <div className="controls">
          <div className="filter">
            <span>Filter:</span>
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'draft' ? 'active' : ''} 
              onClick={() => setFilter('draft')}
            >
              Draft
            </button>
            <button 
              className={filter === 'live' ? 'active' : ''} 
              onClick={() => setFilter('live')}
            >
              Live
            </button>
          </div>
        </div>
      )}

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className={`product-card ${product.isLive ? 'live' : 'draft'}`}>
              <div className="product-image">
                <img src={product.imageUrl} alt={product.name} />
                <span className={`status ${product.isLive ? 'live' : 'draft'}`}>
                  {product.isLive ? 'LIVE' : 'DRAFT'}
                </span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price.toFixed(2)}</p>
                <p className="description">{product.description}</p>
                <button 
                  onClick={() => toggleLiveStatus(product.id)}
                  className={product.isLive ? 'unpublish' : 'publish'}
                >
                  {product.isLive ? 'Unpublish' : 'Publish'}
                </button>
              </div>
            </div>
          ))
        ) : (
          !loading && !error && products.length === 0 && (
            <div className="empty-state">
              <p>No products found. Enter a valid e-commerce URL to preview.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;