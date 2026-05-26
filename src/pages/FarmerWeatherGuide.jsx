import React from 'react';
import { Droplets, Wind, Thermometer, Cloud, AlertTriangle, CheckCircle } from 'lucide-react';

export default function FarmerWeatherGuide() {
  const guides = [
    {
      icon: <Thermometer className="w-8 h-8 text-red-500" />,
      title: 'Temperature Guide',
      conditions: [
        { range: '< 5°C', advice: 'Frost risk - Protect sensitive crops with covers' },
        { range: '5-15°C', advice: 'Cool climate - Good for leafy vegetables' },
        { range: '15-25°C', advice: 'Ideal - Optimal growing conditions for most crops' },
        { range: '25-35°C', advice: 'Hot - Increase watering, provide shade if needed' },
        { range: '> 35°C', advice: 'Very hot - Critical watering, risk of crop stress' }
      ]
    },
    {
      icon: <Droplets className="w-8 h-8 text-blue-500" />,
      title: 'Humidity Guide',
      conditions: [
        { range: '< 30%', advice: 'Low - Increase irrigation, crops may wilt' },
        { range: '30-60%', advice: 'Normal - Healthy conditions, maintain watering' },
        { range: '60-80%', advice: 'High - Monitor for fungal diseases' },
        { range: '> 80%', advice: 'Very high - Risk of fungal/bacterial diseases, improve ventilation' }
      ]
    },
    {
      icon: <Wind className="w-8 h-8 text-cyan-500" />,
      title: 'Wind Guide',
      conditions: [
        { range: '< 5 m/s', advice: 'Calm - Good day for spraying pesticides' },
        { range: '5-10 m/s', advice: 'Moderate - Avoid spraying, harvest with care' },
        { range: '10-15 m/s', advice: 'Strong - Risk of crop damage, secure structures' },
        { range: '> 15 m/s', advice: 'Very strong - Stay indoors, secure all structures' }
      ]
    },
    {
      icon: <Cloud className="w-8 h-8 text-gray-500" />,
      title: 'Rain Guide',
      conditions: [
        { range: 'Light Rain', advice: 'Good for crops, reduces need for irrigation' },
        { range: 'Moderate Rain', advice: 'Check for water logging, improve drainage' },
        { range: 'Heavy Rain', advice: 'Risk of flooding, check crop damage' },
        { range: 'No Rain', advice: 'Maintain regular irrigation schedule' }
      ]
    }
  ];

  return (
    <div className="container py-12">
      <h1 className="section-title">Farmer's Weather Guide</h1>
      <p className="text-gray-600 mb-12">
        Understanding weather conditions is crucial for successful farming. Use this guide to make informed decisions about your crops.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {guides.map((guide, idx) => (
          <div key={idx} className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              {guide.icon}
              <h2 className="text-2xl font-bold text-gray-900">{guide.title}</h2>
            </div>

            <div className="space-y-3">
              {guide.conditions.map((condition, i) => (
                <div key={i} className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg">
                  <p className="font-semibold text-gray-700 mb-1">{condition.range}</p>
                  <p className="text-sm text-gray-600">{condition.advice}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Best Practices */}
      <div className="mt-12 card p-8 bg-gradient-to-r from-green-50 to-blue-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-600" />
          Best Weather Practices for Farmers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">✅ Do's</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Check weather forecast before planning farm activities</li>
              <li>• Spray pesticides during calm weather (< 5 m/s wind)</li>
              <li>• Water crops early morning or late evening</li>
              <li>• Harvest during dry weather for better quality</li>
              <li>• Monitor humidity for disease prevention</li>
              <li>• Plan irrigation based on rainfall forecast</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">❌ Don'ts</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Don't spray during high winds</li>
              <li>• Don't water during heavy rain</li>
              <li>• Don't harvest in wet conditions</li>
              <li>• Don't apply fertilizers before rain expected</li>
              <li>• Don't ignore frost warnings</li>
              <li>• Don't neglect crop protection in extreme heat</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
