import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

export function CoimbatoreMap() {
  const trafficSignals = useQuery(api.smartCity.getTrafficSignals);
  const waterPipelines = useQuery(api.smartCity.getWaterPipelines);
  const activeAlerts = useQuery(api.smartCity.getActiveAlerts);
  const roadClosures = useQuery(api.smartCity.getRoadClosures);
  
  const [selectedLayer, setSelectedLayer] = useState<'all' | 'traffic' | 'water' | 'alerts' | 'roads'>('all');

  if (!trafficSignals || !waterPipelines || !activeAlerts) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  // Coimbatore key locations with coordinates
  const coimbatoreLocations = [
    { name: "Gandhipuram", lat: 11.0168, lng: 76.9558, type: "commercial" },
    { name: "Town Hall", lat: 11.0041, lng: 76.9674, type: "government" },
    { name: "Ukkadam", lat: 10.9925, lng: 76.9618, type: "transport" },
    { name: "Saibaba Colony", lat: 11.0510, lng: 76.9674, type: "residential" },
    { name: "Peelamedu", lat: 11.0296, lng: 76.9750, type: "residential" },
    { name: "RS Puram", lat: 11.0041, lng: 76.9674, type: "commercial" },
    { name: "Race Course", lat: 11.0041, lng: 76.9674, type: "recreational" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "#10b981"; // green
      case "warning": return "#f59e0b"; // yellow
      case "critical": return "#ef4444"; // red
      default: return "#6b7280"; // gray
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case "critical": return "#ef4444";
      case "high": return "#f97316";
      case "medium": return "#f59e0b";
      case "low": return "#3b82f6";
      default: return "#6b7280";
    }
  };

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-yellow-400">🗺️ Coimbatore Infrastructure Map</h3>
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All', icon: '🌐' },
              { key: 'traffic', label: 'Traffic', icon: '🚦' },
              { key: 'water', label: 'Water', icon: '💧' },
              { key: 'alerts', label: 'Alerts', icon: '🚨' },
              { key: 'roads', label: 'Roads', icon: '🛣️' },
            ].map((layer) => (
              <button
                key={layer.key}
                onClick={() => setSelectedLayer(layer.key as any)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedLayer === layer.key
                    ? "bg-yellow-400 text-black"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
              >
                {layer.icon} {layer.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <div className="relative bg-gray-900 rounded-lg h-96 overflow-hidden">
          {/* Map Background - Coimbatore Street Layout */}
          <svg
            viewBox="0 0 800 600"
            className="w-full h-full"
            style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}
          >
            {/* Major Roads */}
            <g stroke="#374151" strokeWidth="3" fill="none">
              {/* Avinashi Road */}
              <line x1="50" y1="200" x2="750" y2="200" />
              {/* Trichy Road */}
              <line x1="100" y1="100" x2="700" y2="500" />
              {/* Mettupalayam Road */}
              <line x1="200" y1="50" x2="200" y2="550" />
              {/* Sathy Road */}
              <line x1="150" y1="150" x2="650" y2="150" />
              {/* Cross Roads */}
              <line x1="400" y1="50" x2="400" y2="550" />
              <line x1="600" y1="100" x2="600" y2="500" />
            </g>

            {/* Area Labels */}
            <g fill="#64748b" fontSize="12" fontFamily="Arial">
              <text x="150" y="180">Gandhipuram</text>
              <text x="350" y="180">Town Hall</text>
              <text x="250" y="350">Ukkadam</text>
              <text x="500" y="130">Saibaba Colony</text>
              <text x="450" y="250">Peelamedu</text>
              <text x="550" y="180">RS Puram</text>
            </g>

            {/* Traffic Signals */}
            {(selectedLayer === 'all' || selectedLayer === 'traffic') &&
              trafficSignals.map((signal, index) => {
                const x = 150 + (index * 120) % 600;
                const y = 150 + (Math.floor(index / 5) * 100);
                return (
                  <g key={signal._id}>
                    <circle
                      cx={x}
                      cy={y}
                      r="8"
                      fill={getStatusColor(signal.status)}
                      stroke="#fff"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y - 15}
                      fill="#fff"
                      fontSize="10"
                      textAnchor="middle"
                    >
                      🚦
                    </text>
                    <title>{`${signal.location} - ${signal.status}`}</title>
                  </g>
                );
              })}

            {/* Water Pipelines */}
            {(selectedLayer === 'all' || selectedLayer === 'water') &&
              waterPipelines.map((pipeline, index) => {
                const x = 200 + (index * 150) % 500;
                const y = 200 + (Math.floor(index / 3) * 120);
                return (
                  <g key={pipeline._id}>
                    <rect
                      x={x - 6}
                      y={y - 6}
                      width="12"
                      height="12"
                      fill={getStatusColor(pipeline.status)}
                      stroke="#fff"
                      strokeWidth="2"
                      rx="2"
                    />
                    <text
                      x={x}
                      y={y - 20}
                      fill="#fff"
                      fontSize="10"
                      textAnchor="middle"
                    >
                      💧
                    </text>
                    <title>{`${pipeline.zone} - ${pipeline.status}`}</title>
                  </g>
                );
              })}

            {/* Active Alerts */}
            {(selectedLayer === 'all' || selectedLayer === 'alerts') &&
              activeAlerts.map((alert, index) => {
                const x = 250 + (index * 100) % 400;
                const y = 250 + (Math.floor(index / 4) * 80);
                return (
                  <g key={alert._id}>
                    <circle
                      cx={x}
                      cy={y}
                      r="12"
                      fill={getAlertColor(alert.severity)}
                      stroke="#fff"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      fill="#fff"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      🚨
                    </text>
                    <title>{`${alert.location} - ${alert.severity} - ${alert.description}`}</title>
                  </g>
                );
              })}

            {/* Road Closures */}
            {(selectedLayer === 'all' || selectedLayer === 'roads') && (
              <g>
                {/* Simulated road closure */}
                <line
                  x1="300"
                  y1="180"
                  x2="500"
                  y2="180"
                  stroke="#ef4444"
                  strokeWidth="6"
                  strokeDasharray="10,5"
                />
                <text x="400" y="170" fill="#ef4444" fontSize="10" textAnchor="middle">
                  🚧 Road Closed
                </text>
              </g>
            )}
          </svg>

          {/* Map Legend */}
          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-yellow-400/20">
            <h4 className="text-sm font-semibold text-yellow-400 mb-2">Legend</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-white">Normal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-white">Warning</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-white">Critical</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-white">Active Alert</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Infrastructure Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-green-400/20">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🚦</div>
            <div>
              <div className="text-lg font-bold text-green-400">
                {trafficSignals.filter(s => s.status === "normal").length}
              </div>
              <div className="text-sm text-green-300">Normal Signals</div>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-blue-400/20">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">💧</div>
            <div>
              <div className="text-lg font-bold text-blue-400">
                {waterPipelines.filter(p => p.status === "normal").length}
              </div>
              <div className="text-sm text-blue-300">Normal Pipelines</div>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-red-400/20">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🚨</div>
            <div>
              <div className="text-lg font-bold text-red-400">{activeAlerts.length}</div>
              <div className="text-sm text-red-300">Active Alerts</div>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/20">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🛣️</div>
            <div>
              <div className="text-lg font-bold text-yellow-400">1</div>
              <div className="text-sm text-yellow-300">Road Closures</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Updates */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">📡 Live Infrastructure Updates</h3>
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {activeAlerts.slice(0, 5).map((alert) => (
            <div key={alert._id} className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg">
              <div className="text-xl">
                {alert.type === "traffic_signal" ? "🚦" : 
                 alert.type === "water_burst" ? "💧" : "🚨"}
              </div>
              <div className="flex-1">
                <div className="text-white font-medium">{alert.description}</div>
                <div className="text-blue-200 text-sm">{alert.location}</div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs ${
                alert.severity === "critical" ? "bg-red-500/20 text-red-400" :
                alert.severity === "high" ? "bg-orange-500/20 text-orange-400" :
                "bg-yellow-500/20 text-yellow-400"
              }`}>
                {alert.severity.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
