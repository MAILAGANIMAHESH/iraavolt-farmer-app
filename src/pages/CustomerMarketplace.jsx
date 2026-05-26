import React, { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';

export default function CustomerMarketplace() {
  const [products] = useState([
    { id: 1, name: 'Organic Tomatoes', price: 45, image: '🍅', rating: 4.5, farmer: 'Rajesh Kumar' },
    { id: 2, name: 'Fresh Carrots', price: 30, image: '🥕', rating: 4.8, farmer: 'Priya Singh' },
    { id: 3, name: 'Green Beans', price: 50, image: '🫘', rating: 4.3, farmer: 'Amit Patel' },
    { id: 4, name: 'Organic Spinach', price: 20, image: '🥬', rating: 4.6, farmer: 'Sunita Das' },
    { id: 5, name: 'Fresh Mushrooms', price: 60, image: '🍄', rating: 4.7, farmer: 'Vikram Singh' },
    { id: 6, name: 'Organic Broccoli', price: 55, image: '🥦', rating: 4.4, farmer: 'Neha Sharma' },
  ]);

  return (
    <div className="container py-12">
      <h1 className="section-title">Fresh Farm Products</h1>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="input flex-1"
        />
        <select className="input md:w-48">
          <option>All Categories</option>
          <option>Vegetables</option>
          <option>Fruits</option>
          <option>Organic</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="card overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
              {product.image}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2">By {product.farmer}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm">{product.rating}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                <button className="btn-secondary px-4">
                  <Heart size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
