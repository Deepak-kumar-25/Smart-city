import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function EnvironmentalData() {
  const environmentalData = useQuery(api.smartCity.getEnvironmentalData);
  const iotSensors = useQuery(api.smartCity.getIoTSensors, { type: "environment" });

  if (!environmentalData || !iotSensors) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const latestData = environmentalData[0];

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return "text-green-400 bg-green-500/20";
    if (aqi <= 100) return "text-yellow-400 bg-yellow-500/20";
    if (aqi <= 150) return "text-orange-400 bg-orange-500/20";
    return "text-red-400 bg-red-500/20";
  };

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups";
    return "Unhealthy";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">🌱 Environmental Monitoring</h2>
        <p className="text-blue-200">Real-time air quality and weather monitoring across Coimbatore</p>
      </div>

      {/* Current Environmental Status */}
      {latestData && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Air Quality */}
          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">🌬️ Air Quality Index</h3>
            
            {/* AQI Gauge */}
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={latestData.airQuality.aqi <= 50 ? "#10b981" : 
                           latestData.airQuality.aqi <= 100 ? "#f59e0b" : 
                           latestData.airQuality.aqi <= 150 ? "#f97316" : "#ef4444"}
                    strokeWidth="3"
                    strokeDasharray={`${(latestData.airQuality.aqi / 200) * 100}, 100`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-white">{latestData.airQuality.aqi}</span>
                  <span className="text-xs text-blue-300">AQI</span>
                </div>
              </div>
            </div>

            <div className={`text-center px-4 py-2 rounded-lg mb-4 ${getAQIColor(latestData.airQuality.aqi)}`}>
              {getAQIStatus(latestData.airQuality.aqi)}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-blue-200">PM2.5:</span>
                <span className="text-white">{latestData.airQuality.pm25} μg/m³</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">PM10:</span>
                <span className="text-white">{latestData.airQuality.pm10} μg/m³</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">CO2:</span>
                <span className="text-white">{latestData.airQuality.co2} ppm</span>
              </div>
            </div>
          </div>

          {/* Weather Data */}
          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">🌤️ Weather Conditions</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center bg-blue-900/20 rounded-lg p-4">
                <div className="text-3xl mb-2">🌡️</div>
                <div className="text-2xl font-bold text-white">{latestData.weather.temperature}°C</div>
                <div className="text-sm text-blue-200">Temperature</div>
              </div>
              <div className="text-center bg-blue-900/20 rounded-lg p-4">
                <div className="text-3xl mb-2">💧</div>
                <div className="text-2xl font-bold text-white">{latestData.weather.humidity}%</div>
                <div className="text-sm text-blue-200">Humidity</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-blue-200">Rainfall:</span>
                <span className="text-white">{latestData.weather.rainfall} mm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Wind Speed:</span>
                <span className="text-white">{latestData.weather.windSpeed} km/h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Location:</span>
                <span className="text-white">{latestData.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Environmental Sensors */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">📡 Environmental Sensors Network</h3>
        
        {iotSensors.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📡</div>
            <p className="text-blue-200">No environmental sensors data available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {iotSensors.map((sensor) => (
              <div key={sensor._id} className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-white">{sensor.location}</h4>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    sensor.status === "online" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                  }`}>
                    {sensor.status}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Sensor ID:</span>
                    <span className="text-white font-mono text-sm">{sensor.sensorId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Reading:</span>
                    <span className="text-white">{sensor.data.value} {sensor.data.unit}</span>
                  </div>
                  {sensor.batteryLevel && (
                    <div className="flex justify-between">
                      <span className="text-blue-200">Battery:</span>
                      <span className={`${sensor.batteryLevel > 20 ? "text-green-400" : "text-red-400"}`}>
                        {sensor.batteryLevel}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Environmental Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">📈 Air Quality Trends</h3>
          <div className="bg-gray-800/50 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">📊</div>
              <p className="text-blue-200">AQI trend chart</p>
              <p className="text-blue-300 text-sm">7-day air quality history</p>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">🌡️ Weather Patterns</h3>
          <div className="bg-gray-800/50 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">🌤️</div>
              <p className="text-blue-200">Weather trend chart</p>
              <p className="text-blue-300 text-sm">Temperature & humidity patterns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Alerts */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">⚠️ Environmental Alerts & Recommendations</h3>
        
        <div className="space-y-4">
          {latestData && latestData.airQuality.aqi > 100 && (
            <div className="bg-orange-500/20 border border-orange-400/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-orange-400">⚠️</span>
                <span className="text-orange-400 font-semibold">Air Quality Alert</span>
              </div>
              <p className="text-orange-300 text-sm">
                Air quality is unhealthy for sensitive groups. Consider limiting outdoor activities.
              </p>
            </div>
          )}
          
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-blue-400">💡</span>
              <span className="text-blue-400 font-semibold">Recommendations</span>
            </div>
            <ul className="text-blue-300 text-sm space-y-1">
              <li>• Monitor air quality before outdoor activities</li>
              <li>• Use public transportation to reduce emissions</li>
              <li>• Plant more trees in urban areas</li>
              <li>• Report environmental concerns to authorities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
