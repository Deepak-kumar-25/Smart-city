import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CoimbatoreMap } from "./CoimbatoreMap";

export function CityOverview() {
  const trafficSignals = useQuery(api.smartCity.getTrafficSignals);
  const waterPipelines = useQuery(api.smartCity.getWaterPipelines);
  const activeAlerts = useQuery(api.smartCity.getActiveAlerts);
  const iotSensors = useQuery(api.smartCity.getIoTSensors, {});
  const environmentalData = useQuery(api.environmentalData.getEnvironmentalData);

  if (!trafficSignals || !waterPipelines || !activeAlerts || !iotSensors) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const stats = {
    trafficSignals: {
      total: trafficSignals.length,
      operational: trafficSignals.filter(s => s.isOperational).length,
      critical: trafficSignals.filter(s => s.status === "critical").length,
    },
    waterPipelines: {
      total: waterPipelines.length,
      normal: waterPipelines.filter(p => p.status === "normal").length,
      critical: waterPipelines.filter(p => p.status === "critical").length,
    },
    alerts: {
      active: activeAlerts.length,
      critical: activeAlerts.filter(a => a.severity === "critical").length,
    },
    iotSensors: {
      total: iotSensors.length,
      online: iotSensors.filter(s => s.status === "online").length,
    },
  };

  const latestEnvironmental = environmentalData?.[0];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-800/50 to-purple-800/50 rounded-2xl p-8 border border-yellow-400/20">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
            Coimbatore Smart City Dashboard
          </h2>
          <p className="text-xl text-blue-200 mb-6">
            Real-time monitoring of city infrastructure and services
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-400">{stats.trafficSignals.operational}</div>
              <div className="text-sm text-blue-200">Signals Online</div>
            </div>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-400">{stats.waterPipelines.normal}</div>
              <div className="text-sm text-blue-200">Pipelines Normal</div>
            </div>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-yellow-400">{stats.alerts.active}</div>
              <div className="text-sm text-blue-200">Active Alerts</div>
            </div>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400">{stats.iotSensors.online}</div>
              <div className="text-sm text-blue-200">IoT Sensors</div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Coimbatore Map */}
      <CoimbatoreMap />

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Traffic Status */}
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-yellow-400">🚦 Traffic Signals</h3>
            <div className={`px-3 py-1 rounded-full text-sm ${
              stats.trafficSignals.critical > 0 ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
            }`}>
              {stats.trafficSignals.critical > 0 ? "Issues Detected" : "All Normal"}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-blue-200">Total Signals:</span>
              <span className="text-white font-semibold">{stats.trafficSignals.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Operational:</span>
              <span className="text-green-400 font-semibold">{stats.trafficSignals.operational}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Critical Issues:</span>
              <span className="text-red-400 font-semibold">{stats.trafficSignals.critical}</span>
            </div>
          </div>
        </div>

        {/* Water Infrastructure */}
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-yellow-400">💧 Water Infrastructure</h3>
            <div className={`px-3 py-1 rounded-full text-sm ${
              stats.waterPipelines.critical > 0 ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
            }`}>
              {stats.waterPipelines.critical > 0 ? "Anomalies Detected" : "All Normal"}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-blue-200">Total Pipelines:</span>
              <span className="text-white font-semibold">{stats.waterPipelines.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Normal Status:</span>
              <span className="text-green-400 font-semibold">{stats.waterPipelines.normal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Critical Issues:</span>
              <span className="text-red-400 font-semibold">{stats.waterPipelines.critical}</span>
            </div>
          </div>
        </div>

        {/* Environmental Status */}
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-yellow-400">🌱 Environment</h3>
            <div className={`px-3 py-1 rounded-full text-sm ${
              (latestEnvironmental?.airQuality.aqi || 0) > 100 ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
            }`}>
              {(latestEnvironmental?.airQuality.aqi || 0) > 100 ? "Poor Quality" : "Good Quality"}
            </div>
          </div>
          {latestEnvironmental && (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-blue-200">Air Quality Index:</span>
                <span className="text-white font-semibold">{latestEnvironmental.airQuality.aqi}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Temperature:</span>
                <span className="text-white font-semibold">{latestEnvironmental.weather.temperature}°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Humidity:</span>
                <span className="text-white font-semibold">{latestEnvironmental.weather.humidity}%</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Alerts */}
      {activeAlerts.length > 0 && (
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-red-400/20">
          <h3 className="text-xl font-semibold text-red-400 mb-4">🚨 Recent Alerts</h3>
          <div className="space-y-3">
            {activeAlerts.slice(0, 3).map((alert) => (
              <div key={alert._id} className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg border border-red-400/20">
                <div>
                  <div className="font-semibold text-white">{alert.description}</div>
                  <div className="text-sm text-blue-200">{alert.location} • {new Date(alert.createdAt).toLocaleString()}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${
                  alert.severity === "critical" ? "bg-red-500/20 text-red-400" : 
                  alert.severity === "high" ? "bg-orange-500/20 text-orange-400" : "bg-yellow-500/20 text-yellow-400"
                }`}>
                  {alert.severity.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* City Vision */}
      <div className="bg-gradient-to-r from-purple-800/50 to-blue-800/50 rounded-2xl p-8 border border-yellow-400/20">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
          Smart Coimbatore 2040 Vision
        </h3>
        <p className="text-blue-200 text-lg leading-relaxed">
          Transforming Coimbatore into a world-class smart city through sustainable innovation, digital governance, 
          and citizen-centric services. Our mission is to create an intelligent urban ecosystem that enhances 
          quality of life while preserving our rich cultural heritage.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🌱</div>
            <div className="text-sm text-blue-200">Sustainable Development</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🤖</div>
            <div className="text-sm text-blue-200">AI-Powered Services</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🏛️</div>
            <div className="text-sm text-blue-200">Digital Governance</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">👥</div>
            <div className="text-sm text-blue-200">Citizen Engagement</div>
          </div>
        </div>
      </div>
    </div>
  );
}
