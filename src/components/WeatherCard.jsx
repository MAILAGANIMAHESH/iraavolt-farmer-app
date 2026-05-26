import React from 'react';

export default function WeatherCard({ icon, label, value }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg shadow">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white rounded-lg">{icon}</div>
        <div>
          <p className="text-gray-600 text-sm">{label}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}
