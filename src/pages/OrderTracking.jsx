import React from 'react';
import { Truck, CheckCircle } from 'lucide-react';

export default function OrderTracking() {
  const steps = [
    { status: 'completed', label: 'Order Confirmed', time: '2 hours ago' },
    { status: 'completed', label: 'Packing', time: '1 hour ago' },
    { status: 'active', label: 'Out for Delivery', time: 'Today' },
    { status: 'pending', label: 'Delivered', time: 'Expected by 6 PM' },
  ];

  return (
    <div className="container py-12">
      <h1 className="section-title">Track Your Order</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 card p-8">
          <h2 className="text-xl font-bold mb-8">Order #ORD-2024-12345</h2>
          
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  ) : step.status === 'active' ? (
                    <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-gray-300"></div>
                  )}
                  {index < steps.length - 1 && (
                    <div className={`w-0.5 h-12 ${step.status === 'completed' ? 'bg-green-600' : 'bg-gray-300'}`}></div>
                  )}
                </div>
                <div className="pt-1">
                  <h3 className="font-bold text-lg">{step.label}</h3>
                  <p className="text-gray-600">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Truck size={20} />
              Delivery Partner
            </h3>
            <p className="text-gray-600">Rajesh Kumar (Driver)</p>
            <p className="text-sm text-gray-500 mt-2">Phone: +91 98765 43210</p>
            <button className="btn-secondary w-full mt-4">Call Driver</button>
          </div>

          <div className="card p-6">
            <h3 className="font-bold mb-4">Estimated Arrival</h3>
            <p className="text-2xl font-bold text-green-600 mb-2">5:30 PM - 6:00 PM</p>
            <p className="text-sm text-gray-600">Today</p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold mb-4">Contact Support</h3>
            <p className="text-gray-600 text-sm mb-4">Need help with your order?</p>
            <button className="btn-primary w-full">Chat with Support</button>
          </div>
        </div>
      </div>
    </div>
  );
}
