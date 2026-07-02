import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function WaterManagement() {
  const waterPipelines = useQuery(api.smartCity.getWaterPipelines);
  const iotSensors = useQuery(api.smartCity.getIoTSensors, { type: "water" });
  const updatePipeline = useMutation(api.smartCity.updateWaterPipeline);

  if (!waterPipelines || !iotSensors) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const handleSimulateAnomaly = async (pipelineId: string, currentPressure: number, currentFlowRate: number) => {
    // Simulate a significant pressure drop and flow rate change
    await updatePipeline({
      pipelineId,
      pressure: currentPressure * 0.6, // 40% pressure drop
      flowRate: currentFlowRate * 0.4, // 60% flow rate drop
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "text-green-400 bg-green-500/20";
      case "warning": return "text-yellow-400 bg-yellow-500/20";
      case "critical": return "text-red-400 bg-red-500/20";
      default: return "text-gray-400 bg-gray-500/20";
    }
  };

  const getPressureLevel = (pressure: number) => {
    if (pressure >= 4.0) return { level: "Optimal", color: "text-green-400" };
    if (pressure >= 3.0) return { level: "Good", color: "text-blue-400" };
    if (pressure >= 2.0) return { level: "Low", color: "text-yellow-400" };
    return { level: "Critical", color: "text-red-400" };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">💧 Water Infrastructure Management</h2>
        <p className="text-blue-200">Real-time monitoring of water pipelines and distribution systems across Coimbatore</p>
      </div>

      {/* Water Pipeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {waterPipelines.map((pipeline) => {
          const pressureInfo = getPressureLevel(pipeline.pressure);
          const daysSinceMaintenance = Math.floor((Date.now() - pipeline.lastMaintenance) / (1000 * 60 * 60 * 24));
          
          return (
            <div key={pipeline._id} className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{pipeline.zone}</h3>
                <div className={`px-3 py-1 rounded-full text-sm ${getStatusColor(pipeline.status)}`}>
                  {pipeline.status.toUpperCase()}
                </div>
              </div>

              <div className="space-y-4">
                {/* Pressure Gauge */}
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-blue-200 text-sm">Water Pressure</span>
                    <span className={`text-sm font-semibold ${pressureInfo.color}`}>{pressureInfo.level}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-gray-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          pipeline.pressure >= 4.0 ? "bg-green-500" :
                          pipeline.pressure >= 3.0 ? "bg-blue-500" :
                          pipeline.pressure >= 2.0 ? "bg-yellow-500" : "bg-red-500"
                        }`}
                        style={{ width: `${Math.min((pipeline.pressure / 5) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-white font-bold">{pipeline.pressure} bar</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Pipeline ID:</span>
                    <span className="text-white font-mono">{pipeline.pipelineId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Flow Rate:</span>
                    <span className="text-white">{pipeline.flowRate} L/min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Last Maintenance:</span>
                    <span className={`${daysSinceMaintenance > 60 ? "text-red-400" : "text-green-400"}`}>
                      {daysSinceMaintenance} days ago
                    </span>
                  </div>
                </div>

                {/* Coordinates */}
                <div className="text-xs text-blue-300 bg-blue-900/20 p-2 rounded">
                  📍 {pipeline.coordinates.lat.toFixed(4)}, {pipeline.coordinates.lng.toFixed(4)}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleSimulateAnomaly(pipeline.pipelineId, pipeline.pressure, pipeline.flowRate)}
                  className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Simulate Pipeline Anomaly
                </button>

                {/* Maintenance Alert */}
                {daysSinceMaintenance > 60 && (
                  <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-yellow-400">⚠️</span>
                      <span className="text-yellow-400 font-semibold">Maintenance Due</span>
                    </div>
                    <p className="text-yellow-300 text-sm mt-1">
                      Pipeline maintenance overdue by {daysSinceMaintenance - 60} days
                    </p>
                  </div>
                )}

                {/* Critical Status Alert */}
                {pipeline.status === "critical" && (
                  <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-red-400">🚨</span>
                      <span className="text-red-400 font-semibold">Critical Issue Detected</span>
                    </div>
                    <p className="text-red-300 text-sm mt-1">
                      Immediate attention required - potential burst or major leak
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Water Sensors Network */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">📡 Water Monitoring Sensors</h3>
        
        {iotSensors.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">💧</div>
            <p className="text-blue-200">No water sensors data available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {iotSensors.map((sensor) => (
              <div key={sensor._id} className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-white text-sm">{sensor.location}</h4>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    sensor.status === "online" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                  }`}>
                    {sensor.status}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-200 text-sm">Reading:</span>
                    <span className="text-white text-sm">{sensor.data.value} {sensor.data.unit}</span>
                  </div>
                  {sensor.batteryLevel && (
                    <div className="flex justify-between">
                      <span className="text-blue-200 text-sm">Battery:</span>
                      <span className={`text-sm ${sensor.batteryLevel > 20 ? "text-green-400" : "text-red-400"}`}>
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

      {/* Water Distribution Map */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">🗺️ Water Distribution Network</h3>
        <div className="bg-gray-800/50 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-blue-200">Interactive water distribution map</p>
            <p className="text-blue-300 text-sm">Real-time pipeline status and flow visualization</p>
          </div>
        </div>
      </div>

      {/* Water Management Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">📊 System Performance</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Average Pressure:</span>
              <span className="text-white">3.7 bar</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">System Efficiency:</span>
              <span className="text-green-400">94%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Leakage Rate:</span>
              <span className="text-yellow-400">2.3%</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">💧 Water Usage</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Daily Consumption:</span>
              <span className="text-white">2.4M Liters</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Peak Hour Usage:</span>
              <span className="text-orange-400">180K L/hr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Conservation Rate:</span>
              <span className="text-green-400">12%</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">🔧 Maintenance</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Scheduled Today:</span>
              <span className="text-blue-400">3 pipelines</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Overdue:</span>
              <span className="text-red-400">1 pipeline</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Avg Repair Time:</span>
              <span className="text-green-400">2.5 hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Water Quality Monitoring */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">🧪 Water Quality Monitoring</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-500/20 rounded-lg p-4 border border-green-400/30 text-center">
            <div className="text-2xl font-bold text-green-400">7.2</div>
            <div className="text-sm text-green-300">pH Level</div>
            <div className="text-xs text-green-200">Optimal</div>
          </div>
          <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-400/30 text-center">
            <div className="text-2xl font-bold text-blue-400">0.3</div>
            <div className="text-sm text-blue-300">Chlorine (mg/L)</div>
            <div className="text-xs text-blue-200">Safe</div>
          </div>
          <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-400/30 text-center">
            <div className="text-2xl font-bold text-purple-400">145</div>
            <div className="text-sm text-purple-300">TDS (ppm)</div>
            <div className="text-xs text-purple-200">Good</div>
          </div>
          <div className="bg-yellow-500/20 rounded-lg p-4 border border-yellow-400/30 text-center">
            <div className="text-2xl font-bold text-yellow-400">0</div>
            <div className="text-sm text-yellow-300">Bacteria Count</div>
            <div className="text-xs text-yellow-200">Safe</div>
          </div>
        </div>
      </div>
    </div>
  );
}
