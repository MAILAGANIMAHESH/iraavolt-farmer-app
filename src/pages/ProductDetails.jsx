import React from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';

export default function ProductDetails() {
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center text-9xl">
          🍅
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-2">Organic Tomatoes</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <span className="text-gray-600">(128 reviews)</span>
          </div>

          <div className="mb-6">
            <span className="text-4xl font-bold text-green-600">₹45</span>
            <span className="text-gray-600 ml-2">per kg</span>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-2">Description</h3>
            <p className="text-gray-600">
              Premium quality organic tomatoes grown without any pesticides or harmful chemicals. 
              Fresh, juicy, and packed with nutrients. Harvested daily for maximum freshness.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-2">Farmer Information</h3>
            <p className="text-gray-600">Rajesh Kumar - FPO Member since 2015</p>
            <p className="text-gray-600">Rating: 4.8/5.0 (250+ successful deliveries)</p>
          </div>

          <div className="flex gap-4 mb-6">
            <input type="number" min="1" defaultValue="1" className="input w-20" />
            <button className="btn-primary flex-1 flex items-center justify-center gap-2">
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button className="btn-secondary px-6">
              <Heart size={20} />
            </button>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-800">
              ✓ Free delivery on orders above ₹500<br/>
              ✓ 24-hour delivery guarantee<br/>
              ✓ Money-back guarantee if not satisfied
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
