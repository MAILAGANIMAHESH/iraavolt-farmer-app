import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import HourlyForecast from '../components/HourlyForecast';
import WeeklyForecast from '../components/WeeklyForecast';

const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '4d8fb5b93d4af21e66a2948710284366';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';

export default function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('Delhi');
  const [searchInput, setSearchInput] = useState('');
  const [unit, setUnit] = useState('metric'); // metric for Celsius, imperial for Fahrenheit

  useEffect(() => {
    fetchWeatherData(city);
  }, [unit]);

  const fetchWeatherData = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      // Current weather
      const weatherRes = await fetch(
        `${WEATHER_API_URL}/weather?q=${cityName}&appid=${WEATHER_API_KEY}&units=${unit}`
      );
      if (!weatherRes.ok) throw new Error('City not found');
      const weatherData = await weatherRes.json();
      setWeather(weatherData);

      // 5-day forecast
      const forecastRes = await fetch(
        `${WEATHER_API_URL}/forecast?q=${cityName}&appid=${WEATHER_API_KEY}&units=${unit}`
      );
      const forecastData = await forecastRes.json();
      setForecast(forecastData);

      // Group hourly data
      const hourlyData = forecastData.list.slice(0, 8);
      setHourly(hourlyData);

      setCity(cityName);
      setSearchInput('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      fetchWeatherData(searchInput);
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case 'Clear':
        return <Sun className="w-16 h-16 text-yellow-400" />;
      case 'Clouds':
        return <Cloud className="w-16 h-16 text-gray-400" />;
      case 'Rain':
        return <CloudRain className="w-16 h-16 text-blue-400" />;
      default:
        return <Cloud className="w-16 h-16 text-gray-400" />;
    }
  };

  if (loading && !weather) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 py-12">
      <div className="container">
        {/* Header */}
        <div className="text-white mb-8">
          <h1 className="text-5xl font-bold mb-2">Weather Dashboard</h1>
          <p className="text-blue-100">Real-time weather information for farmers</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search city..."
              className="flex-1 px-4 py-3 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="btn-primary bg-yellow-400 text-gray-900 hover:bg-yellow-500"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}
              className="btn-secondary bg-white text-gray-800 hover:bg-gray-100"
            >
              °{unit === 'metric' ? 'C' : 'F'}
            </button>
          </div>
        </form>

        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg mb-8">
            <p>Error: {error}</p>
          </div>
        )}

        {weather && (
          <>
            {/* Current Weather Card */}
            <div className="card p-8 mb-8 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col justify-center items-center md:items-start">
                  <h2 className="text-4xl font-bold text-gray-900 mb-2">{city}</h2>
                  <p className="text-gray-600 mb-6">{weather.sys.country}</p>
                  <div className="flex items-center gap-4 mb-4">
                    {getWeatherIcon(weather.weather[0].main)}
                    <div>
                      <p className="text-6xl font-bold text-gray-900">
                        {Math.round(weather.main.temp)}°
                      </p>
                      <p className="text-xl text-gray-600 capitalize">
                        {weather.weather[0].main}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg">
                    Feels like {Math.round(weather.main.feels_like)}°
                  </p>
                </div>

                {/* Weather Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <WeatherCard
                    icon={<Droplets className="w-8 h-8 text-blue-500" />}
                    label="Humidity"
                    value={`${weather.main.humidity}%`}
                  />
                  <WeatherCard
                    icon={<Wind className="w-8 h-8 text-blue-500" />}
                    label="Wind Speed"
                    value={`${Math.round(weather.wind.speed)} m/s`}
                  />
                  <WeatherCard
                    icon={<Gauge className="w-8 h-8 text-blue-500" />}
                    label="Pressure"
                    value={`${weather.main.pressure} hPa`}
                  />
                  <WeatherCard
                    icon={<Eye className="w-8 h-8 text-blue-500" />}
                    label="Visibility"
                    value={`${(weather.visibility / 1000).toFixed(1)} km`}
                  />
                </div>
              </div>
            </div>

            {/* Hourly Forecast */}
            {hourly && <HourlyForecast data={hourly} unit={unit} />}

            {/* 5-Day Forecast */}
            {forecast && <WeeklyForecast data={forecast} unit={unit} />}

            {/* Additional Info */}
            <div className="card p-8 mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Additional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <p className="text-gray-600 mb-2">Max Temperature</p>
                  <p className="text-3xl font-bold text-blue-600">{Math.round(weather.main.temp_max)}°</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <p className="text-gray-600 mb-2">Min Temperature</p>
                  <p className="text-3xl font-bold text-blue-600">{Math.round(weather.main.temp_min)}°</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                  <p className="text-gray-600 mb-2">Cloud Coverage</p>
                  <p className="text-3xl font-bold text-blue-600">{weather.clouds.all}%</p>
                </div>
              </div>
            </div>

            {/* Tips for Farmers */}
            <div className="card p-8 mt-8 bg-gradient-to-r from-green-50 to-blue-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🌾 Farmer's Tips</h3>
              <div className="space-y-3 text-gray-700">
                {weather.main.humidity > 80 && (
                  <p>⚠️ High humidity detected - Be cautious of fungal diseases on crops</p>
                )}
                {weather.wind.speed > 10 && (
                  <p>⚠️ Strong winds - Avoid spraying pesticides today</p>
                )}
                {Math.round(weather.main.temp) > 35 && (
                  <p>⚠️ High temperature - Increase irrigation frequency</p>
                )}
                {Math.round(weather.main.temp) < 5 && (
                  <p>⚠️ Low temperature - Risk of frost damage, protect sensitive crops</p>
                )}
                {weather.weather[0].main === 'Rain' && (
                  <p>✅ Rainfall detected - Good for crops, check water logging</p>
                )}
                {weather.weather[0].main !== 'Rain' && Math.round(weather.main.temp) > 25 && (
                  <p>💡 Dry weather - Continue regular watering schedule</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
