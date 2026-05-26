import React, { useState } from 'react';
import { Plus, Edit2, Trash2, TrendingUp } from 'lucide-react';

export default function FarmerDashboard() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Organic Tomatoes', price: 45, quantity: 50, status: 'Active' },
    { id: 2, name: 'Fresh Carrots', price: 30, quantity: 100, status: 'Active' },
  ]);

  return (
    <div className="container py-12">
      <h1 className="section-title">Farmer Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Total Sales</p>
              <p className="text-3xl font-bold text-green-600">₹45,230</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <div className="card p-6">
          <p className="text-gray-600">Active Products</p>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-gray-600">Pending Orders</p>
          <p className="text-3xl font-bold">8</p>
        </div>
      </div>

      <button className="btn-primary mb-6 flex items-center gap-2">
        <Plus size={20} />
        Add New Product
      </button>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Product</th>
              <th className="px-6 py-3 text-left">Price</th>
              <th className="px-6 py-3 text-left">Quantity</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4">₹{product.price}</td>
                <td className="px-6 py-4">{product.quantity} kg</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="text-blue-600 hover:text-blue-700">
                    <Edit2 size={18} />
                  </button>
                  <button className="text-red-600 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
