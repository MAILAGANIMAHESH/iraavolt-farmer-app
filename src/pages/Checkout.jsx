import React from 'react';
import { CreditCard, MapPin } from 'lucide-react';

export default function Checkout() {
  return (
    <div className="container py-12">
      <h1 className="section-title">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin size={20} />
              Delivery Address
            </h2>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="input" />
              <input type="email" placeholder="Email" className="input" />
              <input type="tel" placeholder="Phone Number" className="input" />
              <textarea placeholder="Full Address" rows="3" className="input"></textarea>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="input" />
                <input type="text" placeholder="ZIP Code" className="input" />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard size={20} />
              Payment Method
            </h2>
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" defaultChecked />
                <span>Credit/Debit Card</span>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" />
                <span>UPI</span>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" />
                <span>Net Banking</span>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="payment" />
                <span>Cash on Delivery</span>
              </label>
            </div>
          </div>
        </div>

        <div className="card p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4 pb-4 border-b">
            <div className="flex justify-between">
              <span>Organic Tomatoes × 2</span>
              <span>₹90</span>
            </div>
            <div className="flex justify-between">
              <span>Fresh Carrots × 1</span>
              <span>₹30</span>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹120</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className="text-green-600">Free</span>
            </div>
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between text-lg font-bold mb-4">
              <span>Total</span>
              <span className="text-green-600">₹120</span>
            </div>
            <button className="btn-primary w-full">Place Order</button>
          </div>
        </div>
      </div>
    </div>
  );
}
