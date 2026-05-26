import React, { useMemo } from 'react';
import { Cloud, CloudRain, Sun } from 'lucide-react';

function getWeatherIcon(main, size = 'w-6 h-6') {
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

export default function WeeklyForecast({ data, unit }) {
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  const dailyForecasts = useMemo(() => {
    const forecasts = {};
    
    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toLocaleDateString('en-US', { 
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
      
      if (!forecasts[dateKey]) {
        forecasts[dateKey] = {
          temps: [],
          conditions: [],
          humidity: [],
          wind: []
        };
      }
      
      forecasts[dateKey].temps.push(item.main.temp);
      forecasts[dateKey].conditions.push(item.weather[0].main);
      forecasts[dateKey].humidity.push(item.main.humidity);
      forecasts[dateKey].wind.push(item.wind.speed);
    });

    return Object.entries(forecasts).slice(0, 5).map(([date, data]) => ({
      date,
      minTemp: Math.round(Math.min(...data.temps)),
      maxTemp: Math.round(Math.max(...data.temps)),
      condition: data.conditions[0],
      avgHumidity: Math.round(data.humidity.reduce((a, b) => a + b) / data.humidity.length),
      avgWind: (data.wind.reduce((a, b) => a + b) / data.wind.length).toFixed(1)
    }));
  }, [data]);

  return (
    <div className="card p-8 mb-8 shadow-xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">5-Day Forecast</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {dailyForecasts.map((forecast, index) => (
          <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-100 p-6 rounded-lg">
            <p className="font-semibold text-gray-700 mb-4">{forecast.date}</p>
            
            <div className="flex justify-center mb-4">
              {getWeatherIcon(forecast.condition, 'w-8 h-8')}
            </div>
            
            <div className="space-y-2">
              <div className="text-center">
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-2xl font-bold text-gray-900">
                  {forecast.maxTemp}{tempUnit}
                </p>
                <p className="text-xs text-gray-500">
                  Low: {forecast.minTemp}{tempUnit}
                </p>
              </div>
              
              <div className="border-t pt-2">
                <p className="text-xs text-gray-600 capitalize">
                  Condition: {forecast.condition}
                </p>
                <p className="text-xs text-gray-600">
                  💧 Humidity: {forecast.avgHumidity}%
                </p>
                <p className="text-xs text-gray-600">
                  💨 Wind: {forecast.avgWind} m/s
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
