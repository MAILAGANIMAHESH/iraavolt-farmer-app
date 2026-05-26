import React from 'react';
import { Cloud, CloudRain, Sun } from 'lucide-react';

function getWeatherIcon(main, size = 'w-8 h-8') {
  switch (main) {
    case 'Clear':
      return <Sun className={`${size} text-yellow-400`} />;
    case 'Clouds':
      return <Cloud className={`${size} text-gray-400`} />;
    case 'Rain':
      return <CloudRain className={`${size} text-blue-400`} />;
    default:
      return <Cloud className={`${size} text-gray-400`} />;
  }
}

export default function HourlyForecast({ data, unit }) {
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="card p-8 mb-8 shadow-xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Hourly Forecast (Next 24 Hours)</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {data.map((item, index) => {
          const date = new Date(item.dt * 1000);
          const hour = date.getHours();
          const time = `${String(hour).padStart(2, '0')}:00`;

          return (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
              <p className="text-sm font-semibold text-gray-700 mb-3">{time}</p>
              <div className="flex justify-center mb-3">
                {getWeatherIcon(item.weather[0].main, 'w-6 h-6')}
              </div>
              <p className="text-lg font-bold text-gray-900">
                {Math.round(item.main.temp)}{tempUnit}
              </p>
              <p className="text-xs text-gray-600 capitalize mt-1">
                {item.weather[0].main}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                💧 {item.main.humidity}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
