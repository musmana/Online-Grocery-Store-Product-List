import React from 'react';
import { ShoppingCart, Tag } from 'lucide-react';

// ProductCard Component - Displays individual product
const ProductCard = ({ name, price, discount, availability, image }) => {
  const finalPrice = discount > 0 ? price - (price * discount / 100) : price;
  
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={image} 
          alt={name}
          className="product-image"
        />
        {discount > 0 && (
          <div className="sale-badge">
            <Tag size={14} />
            On Sale
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">
          {name}
        </h3>
        
        <div className="price-container">
          <div className="price-row">
            <span className="final-price">
              ₹{finalPrice.toFixed(2)}
            </span>
            {discount > 0 && (
              <span className="original-price">
                ₹{price.toFixed(2)}
              </span>
            )}
          </div>
          {discount > 0 && (
            <span style={{ color: 'red', fontSize: '14px', fontWeight: '500' }}>
              {discount}% OFF
            </span>
          )}
        </div>
        
        <div className="product-footer">
          <span className={`stock-badge ${availability ? 'stock-in' : 'stock-out'}`}>
            {availability ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
          
          <button 
            disabled={!availability}
            className={`add-button ${availability ? 'add-button-enabled' : 'add-button-disabled'}`}
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

// ProductList Component - Maps through products
const ProductList = ({ products }) => {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          discount={product.discount}
          availability={product.availability}
          image={product.image}
        />
      ))}
    </div>
  );
};

// Main App Component
export default function App() {
  // Products Array with sample grocery items
  const products = [
    {
      id: 1,
      name: "Fresh Organic Apples",
      price: 150,
      discount: 15,
      availability: true,
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Whole Wheat Bread",
      price: 45,
      discount: 0,
      availability: true,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Fresh Milk (1L)",
      price: 60,
      discount: 10,
      availability: false,
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Basmati Rice (5kg)",
      price: 450,
      discount: 20,
      availability: true,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      name: "Fresh Tomatoes (1kg)",
      price: 40,
      discount: 0,
      availability: true,
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      name: "Olive Oil (500ml)",
      price: 350,
      discount: 25,
      availability: true,
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop"
    },
    {
      id: 7,
      name: "Greek Yogurt",
      price: 80,
      discount: 5,
      availability: false,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop"
    },
    {
      id: 8,
      name: "Fresh Orange Juice (1L)",
      price: 120,
      discount: 0,
      availability: true,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop"
    }
  ];

  return (
    <div>
      {/* Header */}
      <header>
        <div className="container">
          <div className="header-content">
            <div className="header-title">
              <ShoppingCart color="#2563eb" size={32} />
              <h1>FreshMart Grocery</h1>
            </div>
            <div className="header-info">
              {products.filter(p => p.availability).length} items available
            </div>
          </div>
        </div>
      </header>

      {/* Product List */}
      <main className="container">
        <h2 className="section-title">Fresh Products</h2>
        <ProductList products={products} />
      </main>

      {/* Footer */}
      <footer>
        <p>© 2025 FreshMart Grocery - Your Daily Essentials Delivered</p>
      </footer>
    </div>
  );
}