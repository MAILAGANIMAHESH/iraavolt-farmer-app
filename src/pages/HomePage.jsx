import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Leaf, TrendingUp, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">
                Farm Fresh, Direct to Your Door
              </h1>
              <p className="text-xl mb-8 text-green-100">
                Buy premium farm products directly from trusted farmers and FPOs. Support sustainable agriculture and get transparent pricing.
              </p>
              <div className="flex gap-4">
                <Link to="/marketplace" className="btn-primary bg-white text-green-600 hover:bg-gray-100">
                  Shop Now
                </Link>
                <Link to="/farmer-dashboard" className="btn-secondary bg-green-700 text-white hover:bg-green-800">
                  Become a Seller
                </Link>
              </div>
            </div>
            <div className="bg-green-500 h-96 rounded-lg flex items-center justify-center">
              <Leaf size={120} className="text-white opacity-50" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <h2 className="section-title text-center">Why Choose Iraavolt?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card p-6 text-center">
              <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Fair Pricing</h3>
              <p className="text-gray-600">Transparent prices with no hidden middlemen commissions</p>
            </div>
            <div className="card p-6 text-center">
              <Truck className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Real-time tracking and guaranteed delivery within 48 hours</p>
            </div>
            <div className="card p-6 text-center">
              <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Farm Fresh</h3>
              <p className="text-gray-600">100% fresh organic produce directly from verified farmers</p>
            </div>
            <div className="card p-6 text-center">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Community</h3>
              <p className="text-gray-600">Support local farmers and sustainable agriculture</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="container text-center">
          <h2 className="section-title">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Join thousands of customers enjoying fresh farm products
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/marketplace" className="btn-primary">
              Browse Products
            </Link>
            <Link to="/farmer-dashboard" className="btn-secondary">
              Join as Farmer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
